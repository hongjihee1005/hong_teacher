#!/usr/bin/env python3
"""수학게임 메뉴(project/math/index.html) — 2026-12-26 재디자인.

    python3 _build/mathmenu/menu.py && python3 _build/theme/apply_theme.py project/math/index.html

2026-12-27 선생님 '이쁘기는 한데 뭐가 있는지 한눈에 안 보인다' → 판 둘레를 빙 도는 칸 대신, 판 위에 묶음 여섯이 자리를 나눠 갖고 2026-12-27 '수학 오락실'(선생님과 시안 열여덟 장을 견주어 고름): 방 서른둘이 게임기 여섯 대의 화면 안에 모두 보임. 판 둘레에 늘어놓거나, 어두운 방·번쩍이는 플라스틱 게임기로 되돌리지 말 것.
방을 누르면 작은 창(그림·쓰임·안의 메뉴), 간판을 누르면 그 게임기 한 대가 크게(옆 화살표로 다음 게임기), 학년을 고르면 맞지 않는 방이 흐려짐(눌리기는 함).
게임기 사진은 arcade/(arcade2.js → all.py <폴더> → all.py pack <폴더>)가 찍어 img/mathgame/에 둠: W 긴 화면, M 보통 화면, Z 가까이, P 휴대폰·태블릿. 화면 자리 pts.json은 사진과 함께 나오니 손으로 고치지 말 것.
고른 학년은 첫 화면과 같은 hj-grade, 연 카드는 주소 끝 #방이름(뒤로 가면 닫히고, 방에서 돌아오면 그대로 열려 있음). 주사위를 누르면 불이 이리저리 옮겨 다니다 학년에 맞는 방 하나에 멈춤.
그림 art3d/img(objs.js → shoot.js → pack.py), 교구실·일일수학·차근차근은 common/img의 것.
원래 카드 묶음은 화면에서만 숨김(펼침 메뉴·찾기·따로 사이트 export.py·개인 자료방이 읽음 — 지우지 말 것). 방을 더하면 원래 카드와 GROUPS 둘 다에 넣고 줄 나누기 ROWS도 볼 것(수가 다르면 빌드가 멈춤).
<!--mb--> 사이는 직접 고치지 말 것."""
import base64, io, json, pathlib, posixpath, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/math/index.html'
sys.path.insert(0, str(ROOT / '_build/theme')); import apply_theme as AT
# (묶음 이름, 칸 색, [(폴더, 한 줄)]) — 판에 놓이는 차례
GROUPS = [
 ('배우기', '#D9443B', [('mathtools', '화면에 띄워 함께 만져 보는 교구'), ('steps', '그림과 목소리로 천천히 배우기'), ('classgraph', '설문하고 그래프로 만들기')]),
 ('연습하기', '#E58A1F', [('daily', '날마다 계산 열 문제'), ('mathgame', '단원을 고르고 게임으로 연습'), ('estimate', '재지 않고 어림해 별 모으기'), ('lifemath', '장보기, 용돈, 요리, 시간')]),
 ('함께 놀기', '#7B55C7', [('escape', '단서를 모아 수학 자물쇠 풀기'), ('board', '오목, 바둑, 사목, 오셀로, 장기'), ('mathplay', '인쇄해서 모둠과 하는 놀이'), ('quizshow', '모둠끼리 점수를 겨루는 퀴즈'), ('mathboard', '컴퓨터나 친구와 한 판')]),
 ('3D 놀이', '#2B72C4', [('ocean', '문제를 풀어 바다 친구 데려오기'), ('race', '정답이 적힌 문으로 달리기'), ('cannon', '각도와 거리를 재어 쏘기'), ('switch', '알맞은 역으로 열차 보내기'), ('robot', '명령 블록으로 상자 나르기'), ('tower', '빈칸에 맞는 수 블록 쌓기'), ('shop', '가게 주인이 되어 셈하기'), ('builder', '위, 앞, 옆 모양대로 쌓기'), ('mine', '깊이 내려갈수록 비싼 보물'), ('cake', '칼을 그어 똑같이 나누기'), ('gear', '톱니바퀴를 맞물려 돌리기'), ('fold', '전개도를 접어 상자 만들기'), ('capsule', '뽑은 기록으로 속 알아맞히기')]),
 ('생각하기', '#1F8A63', [('thinking', '생각 열쇠를 하나씩 얻는 문제'), ('magic', '해 보고 비밀 밝혀내기'), ('creative', '답을 찾을 때까지 생각하는 퍼즐'), ('mathart', '대칭과 각도로 그리는 그림'), ('coding', '명령을 이어 도형 그리기')]),
 ('읽어 보기', '#B0517F', [('mathpeople', '옛날 수학자의 삶과 발견'), ('mathdict', '그림에서 찾는 수학 낱말')])]
SHOW = {'쌓기나무 건축가': '쌓기나무', '톱니바퀴 시계탑': '톱니 시계탑', '나만의 바다': '나만의 바다', '마을 가게 놀이': '가게 놀이', '연산 자동차 경주': '자동차 경주', '수 블록 탑 쌓기': '블록 탑 쌓기', '똑같이 케이크 가게': '케이크 가게', '뽑기 기계 연구소': '뽑기 연구소'}   # 칸에 적는 짧은 이름(카드에는 온 이름)
TELL = {   # 3D 게임은 안에 고를 메뉴가 없어 무엇을 하는지 한두 문장으로
 'ocean': '문제를 풀어 진주를 모으고, 바다 친구를 데려와 나만의 바다를 꾸며요.', 'race': '문제를 풀고 정답이 적힌 문으로 차를 몰아요.', 'mine': '문제를 풀고 보석을 캐요. 깊이 내려갈수록 값이 비싸요.',
 'shop': '가게 주인이 되어 물건을 담고, 셈을 하고, 거스름돈을 내줘요.', 'cannon': '각도와 거리를 정해 불꽃 공을 쏘아 과녁을 맞혀요.', 'builder': '견본과 설계도를 보고 쌓기나무로 건물을 지어 내 마을을 만들어요.',
 'tower': '수 블록을 빈칸에 꼭 맞게 짜 맞추고, 모든 방법을 찾아요.', 'robot': '명령 블록을 차례로 이어 로봇이 상자를 배달하게 해요.', 'switch': '열차에 적힌 말을 읽고 알맞은 역으로 가게 길을 바꿔요.',
 'gear': '톱니바퀴를 골라 맞물려 시계탑을 움직여요.', 'cake': '칼을 그어 케이크를 똑같이 나누고, 분수만큼 담아요.', 'fold': '모자란 면을 붙이고 접어 올려 상자를 완성해요.', 'capsule': '캡슐을 여러 번 뽑고, 기록을 보며 기계 속을 알아맞혀요.'}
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

# 줄마다 놓는 수: 사진 → 게임기 차례
ROWS = {'W': [[1] * 3, [1] * 4, [2, 1, 2], [4, 5, 4], [2, 1, 2], [1, 1]], 'M': [[1] * 3, [1] * 4, [2, 1, 2], [3, 3, 4, 3], [2, 1, 2], [1, 1]],
        'Z': [[3], [2, 2], [3, 2], [4, 5, 4], [3, 2], [2]], 'P': [[2, 1], [2, 2], [2, 1, 2], [3, 2, 3, 2, 3], [2, 1, 2], [1, 1]]}
CORE = {'W': 2.1, 'M': 1.705, 'Z': 1.66, 'P': .585}; EXT = {'W': (1.3, 1.12), 'M': (1.16, 1.34), 'Z': (1.42, 1.12), 'P': (1, 1)}   # arcade/all.py의 core·ew·eh와 같아야 함
LAB = {'W': .0252, 'M': .0228, 'Z': .034, 'P': .0245}; CAP = {'W': .118, 'M': .118, 'Z': .27, 'P': .2}   # 이름 글자 크기와 그림의 가장 큰 높이(가운데 부분 높이의 몇 배)
def places(NM):
    """방마다 놓일 자리와 간판 자리 CSS: {사진: 규칙 글}"""
    P = json.loads((HERE / 'arcade/pts.json').read_text(encoding='utf-8')); out = {}
    for t in 'WMZP':
        css = ''; asp = CORE[t]
        for i, (gn, _, L) in enumerate(GROUPS):
            q = next(q for q in (P[t] if t in 'WM' else P[f'{t}{i}']) if q[0] == gn); x, y, w, h = q[1:]; R = ROWS[t][i]
            if sum(R) != len(L): sys.exit(f'수학게임 메뉴: {gn} 방 {len(L)}개와 ROWS[{t}] {R}가 다름')
            if t in 'WM': css += f'& .z:nth-of-type({i + 1}) .sg{{left:{x - .3:.2f}%;top:{y - 7.6:.2f}%;width:{w + .6:.2f}%;height:6.3%}}'
            y += .6; h -= 2.2; n = 0
            if len(R) == 2 and max(R) == 1: y += h * .1; h *= .8
            rh = h / len(R)
            for r, c in enumerate(R):
                m = w * (.01 if c == max(R) else .03) if c > 2 else 0; cw = (w - 2 * m) / max(c, 1.6 if max(R) > 1 else 1); x0 = x + (w - cw * c) / 2
                ih = min(rh / 100 - LAB[t] * 1.42, (w / max(R) if c < max(R) else cw) / 100 * asp / 1.27, CAP[t] + (.02 if len(R) < 4 and t == 'W' else 0))
                W = [len(NM[k]) + (5 if c > 3 else 12) if c > 3 or c == 2 and t in 'WM' else 1 for k, _ in L[n:n + c]]; xj = x0   # 촘촘한 줄은 이름이 길수록 넓은 칸
                for v in W: wj = cw * c * v / sum(W); css += f'& .q[data-k={L[n][0]}]{{left:{xj:.2f}%;top:{y + r * rh:.2f}%;width:{wj:.2f}%;height:{rh:.2f}%;--i:{ih:.4f}}}'; n += 1; xj += wj
        out[t] = css
    return out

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
    L = [(norm(c['href']), re.sub(r'^\d+학년 일일수학$', lambda m: m[0][:3], c['label']).replace(' · ', ' ').replace('·', ', ').replace('차근차근 ', '')) for c in AT.children(f) if not c['wait'] and not re.search('/(science|social)/', c['href'])]   # 차근차근 과학·사회는 수학게임에 넣지 않음
    if k == 'quizshow':
        o = {}
        for h, n in L: g, _, t = n.partition('학년 '); o.setdefault(g + '학년' if t else '직접', []).append((h, t or '우리 반 퀴즈 만들기'))
        return list(o.items())
    return [('', L)] if L else []

CSS = '''
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb){max-width:none!important;width:auto!important;padding:0 0 26px!important}
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb)>*:not(#mb):not(footer):not(.hj-hero){display:none!important}
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb)>.hj-hero{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;clip-path:inset(50%)}
&{--cr:#FFFDF8;--ik:#23262F;--dk:#3A3532;--top:69px;position:relative;box-sizing:border-box;color:var(--ik);overflow:hidden;background:linear-gradient(#DFE6E8 88%,#D9A871 88%)}
& *{box-sizing:border-box}
& .core{position:relative}
& .top{z-index:4;color:var(--dk)}
& .top p{margin:0;font-family:mbF,sans-serif;font-weight:400;line-height:1;letter-spacing:-.045em;color:var(--dk);white-space:nowrap}
& .gr{display:grid;grid-template-columns:repeat(7,auto);border-radius:13px;background:#fff}
& .gr button{border:0;border-radius:13px;background:none;color:var(--dk);font-family:inherit;font-weight:700;cursor:pointer;white-space:nowrap;letter-spacing:-.03em}
& .gr button:hover{background:#EFEAE4}& .gr button[aria-pressed=true]{background:var(--dk);color:#fff}
& .dice{display:flex;align-items:center;gap:6px;padding:0;border:0;border-radius:14px;background:none;color:var(--dk);font-family:inherit;font-weight:700;line-height:1.25;letter-spacing:-.03em;text-align:left;cursor:pointer}
& .dice span{font-size:inherit!important;font-weight:700}& .dice img{width:auto;transition:transform .25s}
& .dice:hover img{transform:rotate(-7deg) translateY(-3px)}& .dice.roll img{animation:mbR .5s linear infinite}
@keyframes mbR{25%{transform:rotate(-16deg) translateY(-10px)}75%{transform:rotate(15deg) translateY(-4px)}}
& .q{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--ik);text-decoration:none;transition:opacity .2s}
& .q::before{content:'';position:absolute;inset:1% 2%;border-radius:14px;background:#fff;opacity:0;transition:opacity .15s}
& .q>*{position:relative}
& .q img{flex:none;height:calc(var(--ch)*var(--i));width:auto;transition:transform .18s}
& .q b{display:block;font-size:max(13.5px,calc(var(--ch)*var(--lb)));line-height:1.3;font-weight:700;letter-spacing:-.05em;white-space:nowrap;text-align:center}
& .q:hover::before{opacity:.75}& .q:hover img{transform:translateY(-3px) scale(1.06)}
& .q:is(.on,.lit)::before{opacity:1;box-shadow:0 0 0 3px var(--c)}& .q.lit img{transform:scale(1.08)}
& .q.no{opacity:.2}& .q.no:is(:hover,:focus-visible){opacity:1}
& .sg{position:absolute;padding:0;border:0;border-radius:8px;background:none;font-size:0;cursor:pointer}& .sg:hover{box-shadow:0 0 0 3px var(--c)}
& .ar{display:none;place-items:center;width:clamp(46px,calc(var(--ch)*.074),84px);aspect-ratio:1;padding:0;border:0;border-radius:50%;background:var(--dk);color:#fff;cursor:pointer;z-index:6;box-shadow:0 4px 10px rgba(40,30,20,.3)}& .ar:hover{background:#5A524D}& .ar svg{width:46%;height:auto}
& .all{display:none}
& :is(a,button):focus-visible{outline:3px solid var(--dk);outline-offset:2px}
@media (min-width:1000px) and (min-aspect-ratio:12/10){
&{--as:1.705;--ex:1.16;--ey:1.34;--lb:LBM;--st:max(560px,min(calc(100dvh - var(--top)),calc(100vw/1.705*1.3)));height:var(--st);--bg:url(IMGM.webp)}
&.zm{--as:1.66!important;--ex:1.42!important;--ey:1.12!important;--lb:LBZ!important}
& .core{--cw:min(100vw,calc(var(--st)*var(--as)));--ch:calc(var(--cw)/var(--as));width:var(--cw);height:var(--ch);left:calc((100% - var(--cw))/2);top:calc((var(--st) - var(--ch))/2)}
& .core::before{content:'';position:absolute;left:calc((1 - var(--ex))*50%);top:calc((1 - var(--ey))*50%);width:calc(var(--ex)*100%);height:calc(var(--ey)*100%);background:var(--bg) 0 0/100% 100%}
& .top{position:absolute;left:1.8%;right:1.6%;top:1.4%;height:9.4%;display:flex;align-items:center;gap:calc(var(--ch)*.05)}
& .top p{font-size:calc(var(--ch)*.086)}
& .dice{height:100%;font-size:max(15px,calc(var(--ch)*.0225))!important}& .dice img{height:calc(var(--ch)*.088)}& .dice span{white-space:pre-line}
& .gr{margin-left:auto}& .gr button{min-height:max(42px,calc(var(--ch)*.052));padding:0 calc(var(--ch)*.024);font-size:max(15px,calc(var(--ch)*.0225))}
& .z{display:contents}
PLM
&.zm .top,&.zm .z:not(.now),&.zm .sg{display:none}
&.zm .ar{display:grid;position:absolute;top:46%}&.zm .ar.pv{left:.6%}&.zm .ar.nx{right:.6%}
&.zm .all{display:grid;justify-items:center;gap:2px;position:absolute;left:.2%;top:3%;width:6.6%;padding:8px 0;border:0;border-radius:12px;background:none;color:var(--dk);font-family:inherit;font-size:max(14.5px,calc(var(--ch)*.021));font-weight:700;line-height:1.2;letter-spacing:-.03em;cursor:pointer;z-index:6}&.zm .all svg{width:max(28px,calc(var(--ch)*.045));height:auto}&.zm .all:hover{background:#fff}
}
@media (min-width:1180px) and (min-aspect-ratio:174/100){&{--as:2.1;--ex:1.3;--ey:1.12;--lb:LBW;--bg:url(IMGW.webp)}
PLW
}
@media (min-width:1000px) and (min-aspect-ratio:12/10){PLZ}
@media (max-width:999px),(max-aspect-ratio:1199/1000){&{--lb:LBP;overflow:visible;padding-top:10px}
& .top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;padding:0 16px 10px}& .top p{font-size:clamp(40px,9vw,66px)}& .dice{font-size:16px!important}& .dice img{height:58px}& .gr{margin-left:auto}& .gr button{min-height:46px;padding:0 14px;font-size:17px}
&{background:#DDE4E6}& .ms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}& .z{position:relative;aspect-ratio:.585;container-type:size;--ch:100cqh;background:var(--p) 0 0/100% 100%}& .sg{display:none}
PLP
}
@media (max-width:759px){& .ms{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:699px){& .top{display:grid;grid-template-columns:auto 1fr;gap:4px 8px;padding:0 12px 8px}& .top p{font-size:clamp(38px,11.5vw,56px)}& .dice{justify-self:end}& .dice img{height:50px}& .gr{grid-column:1/-1;margin:0;grid-template-columns:repeat(7,auto)}& .gr button{min-height:44px;padding:0 2px;font-size:15px}
& .ms{background:linear-gradient(#DDE4E6 95%,#D3A474 95%);display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 calc((100vw - max(300px,min(92vw,calc((100dvh - 222px)*.585))))/2)}& .ms::-webkit-scrollbar{display:none}
& .z{flex:none;width:max(300px,min(92vw,calc((100dvh - 222px)*.585)));scroll-snap-align:center}
& .ar{display:grid;position:absolute;bottom:22%;width:46px}& .ar.pv{left:6px}& .ar.nx{right:6px}& .ar[disabled]{display:none}}
/* 작은 창: 판이 뒤에 그대로 보임 — 화면을 가득 채우는 카드로 되돌리지 말 것(2026-12-26 선생님) */
& .mid{position:fixed;inset:0;z-index:90;visibility:hidden;background:rgba(40,34,30,0);transition:background .2s}&.open .mid{visibility:visible;background:rgba(40,34,30,.5)}
& .d{display:none;position:absolute;inset:0;z-index:3;margin:auto;width:fit-content;height:fit-content;max-width:min(620px,calc(100% - 40px));max-height:calc(100% - 28px);box-shadow:0 24px 50px rgba(0,0,0,.45),0 3px 8px rgba(0,0,0,.25);border-radius:18px;background:var(--cr);color:var(--ik);grid-template-columns:clamp(130px,11vw,180px) minmax(0,auto);align-items:center;padding:clamp(20px,3.4vh,34px) clamp(22px,2.4vw,40px);gap:clamp(18px,2.2vw,36px);overflow:auto}
& .d.on{display:grid;animation:mbC .24s ease-out}
@keyframes mbC{from{transform:translateY(14px) scale(.94);opacity:0}}
& .d .pic{display:grid;place-items:center}
& .d .pic img{width:100%;height:auto;max-height:100%;object-fit:contain}
& .d .tx{padding:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:clamp(8px,1.5vh,14px);min-width:0}
& .d h2{margin:0;padding:0 40px 0 0;font:400 clamp(30px,2.6vw,42px)/1.15 mbF,sans-serif!important;letter-spacing:-.04em!important;color:var(--c2);display:block}
& .d h2::before,& .d h2::after{content:none}
& .d p{margin:0;font-size:clamp(17px,1.35vw,21px);line-height:1.5;color:var(--ik)}& .d p.m{font-weight:700;color:var(--c2)}
& .go{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 30px;border-radius:12px;background:var(--c2);color:#fff;font-size:clamp(18px,1.35vw,21px);font-weight:700;text-decoration:none;margin-top:4px}
& .go:hover{filter:brightness(1.12)}
& .li{display:flex;flex-wrap:wrap;gap:0 clamp(14px,1.4vw,24px);width:100%;border-top:1px solid #E4DDD3;padding-top:6px}
& .li a{display:inline-flex;align-items:center;min-height:44px;padding:0 2px;color:var(--ik);font-size:clamp(16px,1.2vw,18.5px);font-weight:600;text-decoration:none;white-space:nowrap;border-bottom:2px solid transparent}
& .li a:hover{color:var(--c2);border-color:var(--c2)}& .li a.me{color:var(--c2);font-weight:800;border-color:var(--c2)}
& .li.many{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:0 12px}& .li.many a{min-height:36px;font-size:clamp(15.5px,1.1vw,17px)}
& .co{display:grid;grid-template-columns:repeat(var(--n),auto);gap:0 clamp(10px,1.3vw,24px);width:100%;justify-content:space-between;border-top:1px solid #E4DDD3;padding-top:8px}
& .co div{display:grid;align-content:start}& .co u{text-decoration:none;font-weight:800;font-size:16px;color:var(--c2);line-height:1.7}
& .co a{display:flex;align-items:center;min-height:32px;color:var(--ik);font-size:clamp(14.5px,1.02vw,16.5px);letter-spacing:-.03em;font-weight:600;text-decoration:none;white-space:nowrap}& #d-escape .tx{gap:7px;padding-top:14px;padding-bottom:14px}& .co a:hover{color:var(--c2);text-decoration:underline;text-underline-offset:4px}
& .co div.me{background:color-mix(in srgb,var(--c) 15%,var(--cr));border-radius:8px;box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 15%,var(--cr))}
& #d-quizshow{max-width:min(800px,calc(100% - 40px))}& #d-escape,& #d-creative{max-width:min(1080px,calc(100% - 40px));grid-template-columns:minmax(0,1fr)}& #d-escape .pic,& #d-creative .pic{display:none}& #d-creative .li.many{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));width:min(800px,58vw)}
& .x{position:absolute;top:12px;right:12px;z-index:2;width:46px;height:46px;border:0;border-radius:50%;background:none;color:var(--ik);cursor:pointer;display:none;place-items:center}&.open .x{display:grid}& .x:hover{background:rgba(0,0,0,.08)}
@media (min-width:1180px) and (max-height:840px){& .d{padding:14px 26px}& .d .tx{gap:5px}& .d h2{font-size:30px!important}& .d p{line-height:1.35;font-size:16.5px}& .go{min-height:46px}& .li a{min-height:38px}& .li.many a,& .co a{min-height:29px}& #d-escape .tx{gap:4px;padding:0}}
@media (max-width:1179px){ & #d-creative .li.many{width:auto}& .d,& #d-escape,& #d-quizshow,& #d-creative{grid-template-columns:minmax(0,1fr);align-content:start}& .d .pic{height:170px}& .d .pic img{height:160px;width:auto}& .co{grid-template-columns:repeat(4,auto);gap:12px 14px}}
@media (max-width:699px){ & .d.on,& #d-escape,& #d-quizshow,& #d-creative{max-width:none}
 & .d.on{position:absolute;inset:auto 0 0;margin:0;width:auto;max-width:none;max-height:82dvh;border-radius:18px 18px 0 0;padding:14px 20px 18px;gap:8px}
 & .d .pic{height:120px}& .d .pic img{height:112px}& .d h2{font-size:32px}& .co{grid-template-columns:repeat(2,minmax(0,1fr))}& .co a{min-height:40px;font-size:15.5px;white-space:normal;word-break:keep-all;line-height:1.25}& .li.many a{min-height:42px}}
@media (prefers-reduced-motion:reduce){& *{animation:none!important;transition:none!important}}
'''
JS = '''
(function(){var B=document.getElementById('mb'),$=function(s){return Array.prototype.slice.call(B.querySelectorAll(s))},Q=$('.q'),Z=$('.z'),ms=B.querySelector('.ms'),x=B.querySelector('.x'),pv=B.querySelector('.pv'),nx=B.querySelector('.nx'),big=matchMedia('(min-width:1000px) and (min-aspect-ratio:12/10)'),g=0,now=null,z=-1,at=-1,busy=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(e){return !g||(+e.dataset.a<=g&&g<=+e.dataset.z)}
function grade(n,save){g=n;$('.gr button').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.g===n))});Q.forEach(function(q){q.classList.toggle('no',!fit(q))});$('[data-gr]').forEach(function(a){a.classList.toggle('me',+a.dataset.gr===n)});
if(save)try{n?localStorage.setItem('hj-grade',n):localStorage.removeItem('hj-grade')}catch(e){}}
function show(k,i){now=k;z=i;B.classList.toggle('open',!!k);B.classList.toggle('zm',i>=0);Z.forEach(function(s,j){s.classList.toggle('now',j===i)});if(i>=0&&big.matches)[i,(i+1)%6,(i+5)%6].forEach(function(j){(new Image).src=B.dataset.p+'Z'+j+'.webp'});if(i>=0)B.style.setProperty('--bg','url('+B.dataset.p+'Z'+i+'.webp)');else B.style.removeProperty('--bg');
$('.d').forEach(function(d){d.classList.toggle('on',d.id==='d-'+k)});Q.forEach(function(q){q.classList.toggle('on',q.dataset.k===k);q.setAttribute('aria-expanded',String(q.dataset.k===k))});
if(k){var d=document.getElementById('d-'+k);d.appendChild(x);d.scrollTop=0}}
function go(k,i,push){show(k,i);var h=k||(i>=0?'machine-'+(i+1):''),u=location.pathname+location.search+(h?'#'+h:'');history[push?'pushState':'replaceState']({k:k,z:i},'',u)}
function from(){var h=decodeURIComponent(location.hash.slice(1)),m=/^machine-([1-6])$/.exec(h),s=history.state||{};show(document.getElementById('d-'+h)?h:null,m?m[1]-1:s.k===h&&h&&s.z>=0?s.z:-1)}
function near(){var c=ms.scrollLeft+ms.clientWidth/2,b=0,v=1e9;Z.forEach(function(s,i){var d=Math.abs(s.offsetLeft+s.offsetWidth/2-c);if(d<v){v=d;b=i}});return b}
function slide(i){if(ms.scrollWidth>ms.clientWidth+2){var s=Z[i];ms.scrollTo({left:s.offsetLeft+s.offsetWidth/2-ms.clientWidth/2,behavior:calm?'auto':'smooth'})}}
function ends(){if(big.matches){pv.disabled=nx.disabled=false;return}var i=near();pv.disabled=i===0;nx.disabled=i===5}
function step(n){if(big.matches)go(null,(z+n+6)%6);else slide(Math.max(0,Math.min(5,near()+n)))}
B.addEventListener('click',function(e){var t=e.target,q=t.closest('.q'),b=t.closest('.gr button'),s=t.closest('.sg');
if(q){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();if(busy)return;now===q.dataset.k?close():go(q.dataset.k,z,!now)}else if(busy)return;else if(b&&!now)grade(+b.dataset.g,1);else if(t.closest('.x'))close();else if(t.closest('.dice'))roll();else if(s){go(null,Z.indexOf(s.parentNode),1);nx.focus({preventScroll:true})}else if(t.closest('.pv'))step(-1);else if(t.closest('.nx'))step(1);else if(t.closest('.all'))back()});
document.addEventListener('click',function(e){if(now&&!busy&&!e.target.closest('#mb .d,#mb .q'))close()});
function close(){var k=now;go(null,z);var q=Q.filter(function(q){return q.dataset.k===k})[0];if(q)q.focus({preventScroll:true})}
function back(){var i=z;go(null,-1);var s=Z[i]&&Z[i].querySelector('.sg');if(s)s.focus({preventScroll:true})}
addEventListener('keydown',function(e){if(e.key==='Escape'){if(now)close();else if(z>=0)back()}else if(z>=0&&!now&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))step(e.key==='ArrowLeft'?-1:1)});addEventListener('popstate',from);addEventListener('hashchange',from);ms.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);
function roll(){if(busy||now)return;var L=Q.map(function(q,i){return i}).filter(function(i){return fit(Q[i])&&i!==at}),t=L[Math.floor(Math.random()*L.length)],m=Z.indexOf(Q[t].closest('.z'));at=t;slide(m);if(calm){go(Q[t].dataset.k,z,1);return}
busy=1;var d=B.querySelector('.dice'),i=0,n=11,p=big.matches||ms.scrollWidth<=ms.clientWidth+2?L:L.filter(function(i){return Z[m].contains(Q[i])}),o=-1;d.classList.add('roll');
(function hop(){if(o>=0)Q[o].classList.remove('lit');var c=t;if(i<n&&p.length>1)do{c=p[Math.floor(Math.random()*p.length)]}while(c===o||(i===n-1&&c===t));o=c;Q[c].classList.add('lit');if(i++<n)setTimeout(hop,70+i*i*2.4);else{d.classList.remove('roll');setTimeout(function(){Q[t].classList.remove('lit');busy=0;go(Q[t].dataset.k,z,1)},520)}})()}
var v=0;try{v=+localStorage.getItem('hj-grade')||0}catch(e){}grade(v>=1&&v<=6?v:0);from();ends()})();
'''
IMGS = '../../img/mathgame/'
ARW = ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % d for d in ('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')] + ['<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4h5v16H3zM9.5 4h5v16h-5zM16 4h5v16h-5z"/></svg>']
X = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
def dark(c):   # 글자·단추에 쓰는 진한 칸 색
    return '#%02X%02X%02X' % tuple(int(int(c[i:i + 2], 16) * .72) for i in (1, 3, 5))

def main():
    s = o = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--mb-->.*?<!--/mb-->\n?', '', s, flags=re.S); s = re.sub(r'<!--mg-tabs-->.*?<!--/mg-tabs-->\n?', '', s, flags=re.S)
    C = cards(s); K = [k for _, _, L in GROUPS for k, _ in L]
    miss = set(C) ^ set(K)
    if miss: sys.exit(f'수학게임 메뉴: 원래 카드와 GROUPS가 다름 {sorted(miss)}')
    cells = det = ''; names = '수학게임'
    SB = {k: subs(k, C[k][0]) for k in K}
    for gn, col, L in GROUPS:
        i = [g[0] for g in GROUPS].index(gn); cells += f'<section class="z" aria-label="{gn}" style="--c:{col};--c2:{dark(col)};--p:url({IMGS}P{i}.webp)"><button class="sg" type="button">{gn} 게임기 크게 보기</button>\n'
        for k, line in L:
            href, nm, gr, how = C[k]; names += nm; a, z = span(gr); im = uri(k)
            cells += (f'<a class="q" href="{href}" data-k="{k}" data-a="{a}" data-z="{z}"><img src="{im}" width="340" height="270" alt=""><b>{SHOW.get(nm, nm)}</b></a>\n')
            S = SB[k]
            def link(h, t):
                m = re.fullmatch(r'(\d)학년', t); return f'<a href="{h}"' + (f' data-gr="{m[1]}"' if m else '') + f'>{t}</a>'
            if len(S) > 1: li = f'<div class="co" style="--n:{len(S)}">' + ''.join('<div' + (f' data-gr="{t[0]}"' if re.fullmatch(r'\d학년', t) else '') + f'><u>{t}</u>' + ''.join(link(*q) for q in L2) + '</div>' for t, L2 in S) + '</div>'
            elif S: li = f'<div class="li{" many" if len(S[0][1]) > 14 else ""}">' + ''.join(link(*q) for q in S[0][1]) + '</div>'
            else: li = ''
            gr2 = gr if '학년' in gr else '1~6학년'
            det += f'<div class="d" id="d-{k}" role="dialog" aria-label="{nm}" style="--c:{col};--c2:{dark(col)}"><div class="pic"><img data-of="{k}" width="340" height="270" alt=""></div><div class="tx"><h2>{nm}</h2><p class="m">{gr2}, {how}</p><p>{TELL.get(k, line)}</p><a class="go" href="{href}">{"시작하기" if not S else "방 열기"}</a>{li}</div></div>\n'
        cells += '</section>\n'
    img = lambda n: 'data:image/webp;base64,' + base64.b64encode((HERE / f'art3d/img/{n}.webp').read_bytes()).decode()
    P = 'html:not(#z1):not(#z2):not(#z3) body main>#mb'; PL = places({k: SHOW.get(C[k][1], C[k][1]) for k in K}); css = CSS
    for t in 'WMZP': css = css.replace('PL' + t, PL[t] if t != 'Z' else PL[t].replace('& ', '&.zm ')).replace('LB' + t, str(LAB[t])).replace(f'IMG{t}', IMGS + t)
    css = re.sub(r'&(?=[ .{:#])', P, css)
    gb = ''.join(f'<button type="button" data-g="{n}" aria-pressed="false">{n}학년</button>' if n else '<button type="button" data-g="0" aria-pressed="true">모든 학년</button>' for n in range(7))
    blk = (f'<!--mb--><style>@font-face{{font-family:mbF;src:url(data:font/woff2;base64,{font(names)}) format("woff2");font-display:block}}{css}</style>\n<div id="mb" data-p="{IMGS}"><div class="core"><div class="top"><p aria-hidden="true">수학게임</p><button class="dice" type="button"><img src="{img("dice")}" width="340" height="270" alt=""><span>주사위로\n고르기</span></button><div class="gr" role="group" aria-label="학년 고르기">{gb}</div></div>\n<div class="ms">{cells}</div>'
           f'<button class="ar pv" type="button" aria-label="앞 게임기">{ARW[0]}</button><button class="ar nx" type="button" aria-label="다음 게임기">{ARW[1]}</button><button class="all" type="button">{ARW[2]}모두 보기</button></div>\n<div class="mid">{det}'
           f'<button class="x" type="button" aria-label="카드 닫기">{X}</button></div></div>\n'
           f"<script>document.querySelectorAll('#mb .pic img').forEach(function(m){{m.src=document.querySelector('#mb .q[data-k=\"'+m.dataset.of+'\"] img').src}});{JS}</script><!--/mb-->\n")
    m = re.search(r'<!--/hj-hero-->\n?', s); at = m.end() if m else re.search(r'<h2 class="sec-h"', s).start()
    s = s[:at] + blk + s[at:]
    if s != o: OUT.write_text(s, encoding='utf-8')
    print('수학게임 메뉴', len(K), '방', len(blk) // 1024, 'KB')
if __name__ == '__main__': main()
