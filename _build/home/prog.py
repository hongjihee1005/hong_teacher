"""교육 프로그램 메뉴(project/index.html)와 방탈출 메뉴(project/escape/index.html)의 화면(2026-12-27). apply_theme.py의 put_gdir()가 부름.
교육 프로그램 = 방마다 물건 하나와 바로 가기 숫자(마당·학년·단계), 방탈출 = 학년을 고르면 그 학년 다섯 방의 잠긴 문. 이름과 글은 원래 카드에서 읽음(카드는 지우지 말 것).
방을 더하면: 카드 + ORD에 한 줄 + 물건 그림(art3d/prog.js → img/home/p-<이름>.webp). 방탈출은 카드(escape/build.py가 만듦) + project/escape/door/<방>.webp."""
import re
from pathlib import Path
import importlib.util as U
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sp = U.spec_from_file_location('hj_subj', HERE / 'subj.py'); sj = U.module_from_spec(sp); sp.loader.exec_module(sj); hm = sj.hm
R6 = lambda f, lab, n=6: (lab, [(str(i), f.format(i)) for i in range(1, n + 1)])
G = R6('#', '학년')
# 줄마다 네 방: (카드 주소, 그림, 한 줄, (이름표, [(글자, 주소)…]))
ORD = [('놀며 익히기', [('math/index.html', 'math', '게임, 교구, 사고력까지 서른두 방', ('', [('교과수학게임', 'mathgame/index.html'), ('방탈출', 'escape/index.html')])),
        ('play3d/index.html', '3d', '학년과 과목으로 고르는 입체 놀이', R6('play3d/index.html#g{}', '학년')),
        ('../common/typing/index.html', 'typing', '교과서 낱말로 손가락 자리부터', ('', [('한글', '../common/typing/ko.html'), ('영어', '../common/typing/en.html'), ('게임', '../common/typing/game.html')])),
        ('../special/cube/index.html', 'cube', '처음 맞추기부터 기록 재기까지 20차시', R6('../special/cube/m{}.html', '마당', 3))]),
       ('겨루며 생각하기', [('../special/chess/index.html', 'chess', '말 이름부터 경기 운영까지 175차시', R6('../special/chess/m{}.html', '마당')),
        ('../special/baduk/index.html', 'baduk', '작은 판에서 한 걸음씩 두어 보기', R6('../special/baduk/m{}.html', '마당')),
        ('goldenbell/index.html', 'bell', '같은 책을 읽고 반 전체가 함께 푸는 퀴즈', None),
        ('detective/index.html', 'detective', '글 속 단서로 사건을 푸는 읽기 놀이', R6('detective/index.html#g{}', '학년'))]),
       ('읽고 함께 살기', [('reading/index.html', 'read', '여러 기관이 추천한 책을 고르는 책장', R6('reading/g{}.html', '학년')),
        ('../thinking/index.html', 'think', '생각을 꺼내고 보이게 하는 23가지 방법', R6('../thinking/index.html#s{}', '단계', 5)),
        ('changche/index.html', 'cc', '안전, 인성, 인권 수업의 영상과 활동지', R6('changche/index.html#m/{}', '학년')),
        ('global/index.html', 'world', '지구촌 스무 주제를 배우고 실천하기', ('', [('함께 읽을 책', 'gced-books/index.html')]))])]
def cards(s): return {m[1]: (re.sub(r'<.*?>', '', m[2]), re.sub(r'<.*?>', '', m[3] or ''), m[4] or '') for m in re.finditer(r'<a class="[^"]*card room[^"]*"[^>]*href="([^"]+)"[^>]*>(?:(?!</a>).)*?class="nm">(.*?)</span>(?:<span class="hj-mt">(.*?(?:</span></span>|</span>)))?(?:<small>(.*?)</small>)?(?:(?!<a ).)*?</a>', s, re.S)}
def page(up, ink, body, js=''): return re.sub(r'style="--ink:[^"]*"', f'style="--ink:{ink};--n:2"', sj.wrap(3, 'math', up, body, js), count=1)
def head(t, bk, u, extra=''): return f'<div class="sj-top"><div class="sj-h">{f"""<a class="sj-bk" href="{u}">{bk}</a>""" if bk else ""}<h2 class="sj-t">{t}</h2>{extra}</div></div>'
def program(s):
    C = cards(s); seen = set(); b = ''
    def item(u, k, d, q):
        n = C[u][0]; seen.add(u); f = f'img/home/p-{k}.webp'
        im = f'<img src="../{f}" width="600" height="440" alt="">' if k and (ROOT / f).exists() else ''
        l = ''
        if q: l = '<p class="pg-l' + ('' if q[0] else ' pg-w') + '">' + (f'<span>{q[0]}</span>' if q[0] else '') + ''.join(f'<a href="{h}"' + (f' aria-label="{n} {a}{q[0]}"' if q[0] else '') + f'>{a}</a>' for a, h in q[1]) + '</p>'
        return f'<li><a class="pg-a" href="{u}">{im}<b>{n}</b><small>{d}</small></a>{l}</li>'
    for t, L in ORD: b += f'<section class="pg-r"><h3>{t}</h3><ul>' + ''.join(item(*x) for x in L if x[0] in C) + '</ul></section>'
    rest = [u for u in C if u not in seen]
    if rest: b += '<section class="pg-r"><h3>그 밖의 방</h3><ul>' + ''.join(item(u, '', C[u][1], None) for u in rest) + '</ul></section>'
    return page('../', '#1D4E89', head('교육 프로그램', '', '') + f'<div class="pg">{b}</div>')
def escape(s):
    T = []
    for m in re.finditer(r'<h2 class="sec-h">(.*?)</h2>(.*?)(?=<h2 class="sec-h">|<footer|$)', s, re.S):
        c = cards(m[2])
        if c: T.append((re.sub(r'<.*?>', '', m[1]).strip(), c))
    b = tabs = ''; bd = ''; no = 0
    for t, c in T:
        rooms = {u: v for u, v in c.items() if u.endswith('.html') and (ROOT / 'project/escape/door' / (re.sub(r'(-3d)?\.html', '', u) + '.webp')).exists()}
        for u, v in c.items():
            if u not in rooms: bd += f'<a class="hj-tonly" href="{u}">{v[0]}</a>'
        if not rooms: continue
        g = re.match(r'(\d)학년', t); k = f'g{g[1]}' if g else 'gh'; no += 1
        tabs += f'<button type="button" aria-pressed="false" data-k="{k}">{t if g else "역사"}</button>'
        li = ''; tm = next((re.search(r'제한 (\d+)분', v[1])[1] for v in rooms.values() if '제한' in v[1]), '40')
        for i, (u, v) in enumerate(rooms.items(), 1):
            mt = v[1].split(' · ')[0]; st = re.split(r'(?<=[.!?])\s', v[2].split(' · 추천')[0]); nm = re.sub(r' 탈출$', '', v[0])
            li += f'<li><a href="{u}"><img src="door/{re.sub(r"(-3d)?.html", "", u)}.webp" width="480" height="640" alt="" loading="lazy" decoding="async"><b>{nm}</b><span>{mt}</span><small>{st[0] if len(st[0]) > 24 or len(st) < 2 else " ".join(st[:2])}</small></a></li>'
        b += f'<section class="ed" id="r-{k}" hidden><h3>{t}</h3><p class="ed-n">방 안에서 단서를 찾아 자물쇠를 풀어요. 한 방에 {tm}분까지 걸려요.</p><ul>{li}</ul></section>'
    ex = f'<div class="sj-g"><p class="sj-m ed-t" role="group" aria-label="학년 고르기">{tabs}</p></div>'
    n = f'<p class="ed-n hj-tonly">선생님용 {bd}</p>' if bd else ''
    return page('../../', '#B0362B', head('수학 방탈출', '수학게임', '../math/index.html', ex) + f'<div class="ed-w">{b}{n}</div>', '<script>' + (HERE / 'door.js').read_text(encoding='utf-8') + '</script>')
def hub(s): return page('../../', '#0F6C74', head('3D 체험관', '교육 프로그램', '../index.html'))
HERO = ['screen', 'doc', 'print', 'class']   # 교실 도구 묶음 차례대로
def tools(s):
    """교실 도구: 묶음 넷을 나란히, 도구 이름과 쓰임이 한 화면에. 선생님 모드가 아니면 모두 숨기고 켜는 말만"""
    b = ''; n = 0
    for m in re.finditer(r'<h2 class="sec-h">(.*?)</h2>(.*?)(?=<h2 class="sec-h">|<footer|$)', s, re.S):
        c = cards(m[2])
        if not c: continue
        t = re.sub(r'^\W+', '', re.sub(r'<.*?>', '', m[1])).strip(); li = ''; on = 0
        for u, v in c.items():
            tm = 1   # 2026-12-27 선생님 요청: 교사 메뉴를 끄면 도구가 하나도 안 보임
            li += f'<li{" class=tk-t" if tm else ""}><a href="{u}"><b>{v[0]}</b><small>{v[1]}</small></a></li>'
        k = HERO[n] if n < len(HERO) else ''; n += 1; f = f'img/home/t-{k}.webp'
        b += f'<section{"" if on else " class=tk-t"}>' + (f'<img src="../{f}" width="600" height="440" alt="">' if (ROOT / f).exists() else '') + f'<h3>{t}</h3><ul>{li}</ul></section>'
    k = s.count('hj-tonly card')
    return page('../', '#2B4A7C', head('선생님 컴퓨터', '', '') + f'<div class="tk">{b}</div><p class="tk-m">잠겨 있어요. 선생님만 여는 컴퓨터예요. <button type="button" onclick="document.querySelector(\'.hj-tbtn\').click()">선생님 모드 켜기</button></p>')
LT = [('capture.html', 'cap'), ('zoom.html', 'zoom'), ('pin.html', 'pin'), ('spot.html', 'spot'), ('postit.html', 'post')]
def screen(s):
    """화면 도구 : 이름은 이 쪽의 카드에서, 쓰임은 교실 도구 메뉴의 카드에서"""
    C = cards(s); D = {u.split('/')[-1]: v[1] for u, v in cards((ROOT / 'tools/index.html').read_text(encoding='utf-8')).items() if 'lesson-tools/' in u}
    li = ''.join(f'<li><a class="pg-a" href="{u}"><img src="../img/home/t-{k}.webp" width="600" height="440" alt=""><b>{C[u][0]}</b><small>{D.get(u, "")}</small></a></li>' for u, k in LT if u in C)
    return page('../', '#2B4A7C', head('화면 도구', '선생님 컴퓨터', '../tools/index.html', '<p class="sj-vd"></p>') + f'<style>@media(min-width:1100px){{.pg-5 ul{{grid-template-columns:repeat(5,minmax(0,1fr))!important}}}}</style><div class="pg pg-5"><section class="pg-r"><h3>교과서 뷰어, PPT, 동영상 등 어떤 화면에도 쓸 수 있어요</h3><ul>{li}</ul></section></div>',
                "<script>document.addEventListener('DOMContentLoaded',function(){var v=document.querySelector('.hj-hero .hj-vid');if(v)document.querySelector('.sj-vd').append(v)})</script>")
CR = [('1학기', [('m3', 'bagcard'), ('m4', 'sprout'), ('m5', 'carnation'), ('m6', 'mobile'), ('m7', 'melon')]), ('2학기', [('m9', 'applebasket'), ('m10', 'mooncard'), ('m11', 'hedgehog'), ('m12', 'ornament'), ('m1', 'bokpouch')])]
def craft(s):
    """계절·행사 만들기: 달마다 도안을 오려 낸 종이 작품 하나씩을 빨랫줄 두 줄(1학기·2학기)에. 달 이름과 작품은 원래 카드에서. 그림 craft/img/(오리는 법 _build/craft/cut/)"""
    C = cards(s); b = ''
    for t, L in CR:
        li = ''
        for k, w in L:
            v = C.get(k + '.html')
            if not v: continue
            m, n = v[0].split(' ', 1)
            li += f'<li data-m="{k[1:]}"><a href="{k}.html"><span class="mk-i"><img src="img/{w}.webp" alt=""></span><b>{m}</b><span>{n}</span><small>{re.sub(r", 1~6학년$", "", v[2])}</small></a></li>'
        b += f'<section class="mk-r"><h3>{t}</h3><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 80 100 0"/></svg><ul>{li}</ul></section>'
    g = ''.join(f'<a href="learn.html#g{i}" aria-label="교과 학습 도안 {i}학년">{i}</a>' for i in range(1, 7))
    sn = ''.join(f'<a href="jeolgi.html#s-{k}">{n}</a>' for k, n in (('spring', '봄'), ('summer', '여름'), ('autumn', '가을'), ('winter', '겨울')))
    def fan(L): return '<span class="mk-f">' + ''.join(f'<img src="{x}" alt="" loading="lazy">' for x in L) + '</span>'
    e = (f'<li><a class="mk-a" href="jeolgi.html">{fan(["jeolgi/j23/g3_thumb.jpg", "jeolgi/j01/g3_thumb.jpg", "jeolgi/j07/g3_thumb.jpg"])}<b>24절기 색칠 도안</b><small>절기마다 우리 풍속을 민화 그림으로</small></a><p class="pg-l pg-w">{sn}</p></li>'
         f'<li><a class="mk-a" href="learn.html">{fan(["learn/l12/thumb.jpg", "learn/l02/thumb.jpg", "learn/l05/thumb.jpg"])}<b>교과 학습 도안</b><small>만들면서 배우는 여러 교과 도안 458가지</small></a><p class="pg-l">{g}<span>학년</span></p></li>')
    js = "<script>(function(){var m=new Date().getMonth()+1;m={2:1,8:9}[m]||m;var e=document.querySelector('.mk-r li[data-m=\"'+m+'\"]');if(e){e.className='on';e.querySelector('b').insertAdjacentHTML('beforeend',' <i>이번 달</i>')}})()</script>"
    return page('../', '#22375C', '<div class="mk">' + head('계절·행사 만들기', '선생님 컴퓨터', '../tools/index.html') + f'<p class="lf-n">달을 고르면 그달의 작품이 1~6학년 도안으로 나와요. 여기 걸린 작품은 모두 1학년 도안을 오린 것이에요.</p>{b}</div><ul class="mk-e">{e}</ul>', js)
def gced(s):
    """함께 읽을 책(세계시민): 화면은 _build/gced-books/build.py의 block()"""
    sp = U.spec_from_file_location('hj_gcedbooks', ROOT / '_build/gced-books/build.py'); m = U.module_from_spec(sp); sp.loader.exec_module(m); css, b, js = m.block()
    return page('../../', '#17697A', css + '<div class="gk">' + head('함께 읽을 책', '세계시민교육', '../global/index.html') + b + '</div>', js)
ST = [('grade3/math/fraction', 'frac', '전체를 똑같이 나눈 조각에서 시작해요', {'3-1': '분수와 단위분수, 크기 비교', '3-2': '진분수, 가분수, 대분수', '4-2': '분수의 덧셈과 뺄셈'}),
      ('grade3/math/multiply', 'times', '묶어 세기에서 시작해요', {'2-1': '묶어 세기와 몇의 몇 배', '2-2': '곱셈구구', '3-1': '(두 자리 수) × (한 자리 수)', '3-2': '(세 자리 수) × (한 자리 수), (두 자리 수) × (두 자리 수)', '4-1': '(세 자리 수) × (두 자리 수)'}),
      ('grade3/math/divide', 'share', '똑같이 나누어 담기에서 시작해요', {'3-1': '똑같이 나누기, 곱셈과의 관계', '3-2': '나머지가 있는 나눗셈, (세 자리 수) ÷ (한 자리 수)', '4-1': '두 자리 수로 나누기'}),
      ('grade4/math/decimal', 'dec', '1을 똑같이 열로 나눈 하나에서 시작해요', {'3-1': '소수 한 자리 수와 크기 비교', '4-2': '소수 두 자리 수와 세 자리 수, 소수의 덧셈과 뺄셈'}),
      ('grade5/math/reduce', 'same', '약수와 배수에서 시작해요', {'u2': '약수와 배수, 최대공약수와 최소공배수', 'u4': '약분과 통분, 분수의 크기 비교'}),
      ('grade5/math/fraccalc', 'fcalc', '분모가 다른 피자 조각에서 시작해요', {'f1': '통분해서 더하고 빼기, 대분수의 계산', 'f2': '분수의 곱셈, 커질 때와 작아질 때', 'f3': '자연수로 나누기', 'f4': '분수로 나누기, 곱셈으로 바꾸는 까닭'}, {'f1': '5학년 덧셈과 뺄셈', 'f2': '5학년 곱셈', 'f3': '6학년 나눗셈 (1)', 'f4': '6학년 나눗셈 (2)'}),
      ('grade4/math/time', 'clock', '시계의 긴바늘과 짧은바늘에서 시작해요', {'1-2': '몇 시, 몇 시 30분', '2-2': '몇 시 몇 분, 걸린 시간, 달력', '3-1': '초 단위, 시간의 덧셈과 뺄셈'})]
SQ = {'u2': '5학년 1학기 2단원', 'u4': '5학년 1학기 4단원'}   # 학기가 아니라 단원으로 나눈 묶음(약분과 통분)의 이름
# 과학과 사회(2027-01-01): (폴더, 그림, 한마디, {묶음: 배우는 것}, {묶음: 이름})
STK = [
      ('grade6/science/sky', 'sky', '밤하늘의 달과 별에서 시작해요', {'s1': '달의 모양, 행성과 별, 별자리', 's2': '지구의 자전과 공전, 계절별 별자리', 's3': '태양의 높이와 기온, 계절이 생기는 까닭'}, {'s1': '4학년 밤하늘', 's2': '6학년 지구의 운동', 's3': '6학년 계절의 변화'}),
      ('grade6/science/force', 'force', '밀고 당기는 힘에서 시작해요', {'f1': '힘과 무게, 수평 잡기, 지레와 빗면', 'f2': '물체의 운동과 속력, 교통안전'}, {'f1': '3학년 힘과 우리 생활', 'f2': '6학년 물체의 운동'}),
      ('grade6/science/light', 'light', '북을 두드려 보는 데서 시작해요', {'l1': '소리의 떨림, 크기와 높낮이, 소리의 전달', 'l2': '빛의 나아감, 거울과 렌즈'}, {'l1': '3학년 소리의 성질', 'l2': '5학년 빛의 성질'}),
      ('grade6/science/life', 'bio', '씨앗과 나비에서 시작해요', {'b1': '동물과 식물의 한살이', 'b2': '생물과 환경, 먹이 관계', 'b3': '뼈와 근육, 소화, 순환과 호흡, 자극과 반응', 'b4': '뿌리, 줄기, 잎, 꽃이 하는 일'}, {'b1': '3학년 생물의 한살이', 'b2': '4학년 생물과 환경', 'b3': '5학년 우리 몸', 'b4': '6학년 식물'}),
      ('grade6/science/land', 'land', '흐르는 물과 흙에서 시작해요', {'d1': '물이 바꾸는 땅, 화산과 지진', 'd2': '지층과 퇴적암, 화석', 'd3': '습도, 이슬과 구름, 바람'}, {'d1': '4학년 땅의 변화', 'd2': '5학년 지층과 화석', 'd3': '5학년 날씨'}),
      ('grade6/science/matter', 'matter', '컵과 주스에서 시작해요', {'m1': '물질의 성질, 고체와 액체와 기체', 'm2': '물이 얼고 마르고 끓고 맺히기', 'm3': '공기의 무게와 부피'}, {'m1': '3학년 물체와 물질', 'm2': '4학년 물의 상태 변화', 'm3': '4학년 여러 가지 기체'}),
      ('grade6/science/solution', 'solution', '설탕을 물에 녹이는 데서 시작해요', {'s1': '녹는 것과 녹이는 것, 용액의 진하기', 's2': '체, 물과 기름, 거름과 증발', 's3': '지시약과 산성 용액, 염기성 용액'}, {'s1': '5학년 용해와 용액', 's2': '5학년 혼합물의 분리', 's3': '6학년 산과 염기'}),
      ('grade6/science/elec', 'elec', '자석을 클립에 대어 보는 데서 시작해요', {'e1': '자석의 극, 밀고 당기는 힘, 나침반', 'e2': '전기 회로, 전지의 직렬연결, 전자석, 안전'}, {'e1': '4학년 자석의 이용', 'e2': '6학년 전기의 이용'}),
      ('grade6/science/heat', 'heat', '온도를 재어 보는 데서 시작해요', {'h1': '온도, 전도와 대류와 복사, 단열', 'h2': '연소의 조건, 타고 나서 생기는 것, 불 끄기'}, {'h1': '5학년 열과 우리 생활', 'h2': '6학년 물질의 연소'}),
       ('grade6/science/wild', 'wild', '토끼와 나비를 나누어 보는 데서 시작해요', {'w1': '땅과 물, 사막과 극지방에 사는 동물', 'w2': '잎의 생김새, 들과 산, 물, 사막의 식물'}, {'w1': '3학년 동물의 생활', 'w2': '3학년 식물의 생활'})]
STS = [('grade4/social/map', 'map', '위에서 내려다본 모습에서 시작해요', {'m1': '방위, 기호, 축척, 등고선', 'm2': '우리 국토의 땅과 기후', 'm3': '위도와 경도, 대륙과 대양'}, {'m1': '4학년 지도 읽기', 'm2': '5학년 우리 국토', 'm3': '6학년 세계 지도'}),
       ('grade6/social/economy', 'econ', '무엇을 살지 고르는 데서 시작해요', {'e1': '선택과 희소성, 생산과 소비, 지역의 교류', 'e2': '시장경제, 가계와 기업, 근로자의 권리, 기업의 책임', 'e3': '경제성장과 생활, 무역을 하는 까닭'}, {'e1': '4학년 경제활동과 교류', 'e2': '6학년 시장경제', 'e3': '6학년 경제성장과 무역'}),
       ('grade6/social/democracy', 'demo', '우리 반 회의에서 시작해요', {'d1': '함께 결정하기, 주민 자치, 지역문제 해결', 'd2': '선거의 원칙, 국회와 행정부와 법원, 권력 분립', 'd3': '미디어의 역할, 사실과 의견 가려 보기'}, {'d1': '4학년 민주주의와 지역', 'd2': '6학년 선거와 국가기관', 'd3': '6학년 미디어'})]
def lcss(): return '<style id="lf-css">' + (HERE / 'leaf.css').read_text(encoding='utf-8') + '</style>'
STG = [('math', '수학', ST, 'frac', '분수와 곱셈부터 분수의 계산까지'), ('science', '과학', STK, 'sky', '밤하늘부터 동물과 식물까지'), ('social', '사회', STS, 'map', '우리 동네 지도부터 경제와 민주주의까지')]
def _stc():
    """묶음 카드(이름)는 common/steps/index.html의 숨긴 카드 한 곳에만 둠"""
    return cards((ROOT / 'common/steps/index.html').read_text(encoding='utf-8'))
def _stn(k):
    import json
    n = {}
    for x in json.loads((ROOT / f'{k}/scenes.json').read_text(encoding='utf-8')): q = x.rsplit('-', 1)[0]; n[q] = n.get(q, 0) + 1
    return n
def steps(s):
    """차근차근 시리즈 첫 화면(common/steps): 수학·과학·사회 방 셋으로 나눔(2027-01-02 선생님 요청). 방은 math·science·social.html = steproom(). 새 묶음이 생기면 숨긴 카드와 ST·STK·STS에 한마디"""
    C = cards(s); b = ''; left = set(C)
    for i, n, l, im, d in STG:
        li = ''; t = 0
        for x in l: u = f'../../{x[0]}/index.html'; m = sum(_stn(x[0]).values()); t += m; left.discard(u); li += f'<li><a href="{u}"><span>{C[u][0].replace("차근차근 ", "")}</span><i>{m}차시</i></a></li>'
        b += f'<section><a class="st-h" href="{i}.html"><img src="../../img/home/p-{im}.webp" width="600" height="440" alt=""><h3>{n}</h3><small>{d}, {t}차시</small></a><ol class="st-s">{li}</ol></section>'
    assert not left, ('ST·STK·STS에 없는 묶음', left)
    js = "<script>(function(){var h=location.hash.slice(1);if(/^(math|science|social)$/.test(h))location.replace(h+'.html')})()</script>"   # 예전 주소 index.html#science
    return page('../../', '#9A520C', lcss() + head('차근차근 시리즈', '기초 학습', '../index.html') + f'<p class="lf-n">선생님과 친구의 목소리를 들으며 그림으로 익혀요. 알아보기, 함께 해요, 혼자 해요 차례로 나아가요.</p><div class="st st-3">{b}</div>', js)
def steproom(k):
    """과목 방(common/steps/<과목>.html): 묶음마다 배우는 것과 차시 수(scenes.json에서 셈)"""
    C = _stc(); i, nm, L = next((i, n, l) for i, n, l, _, _ in STG if i == k)
    def one(k, im, d, Q, N=SQ):
        u = f'../../{k}/index.html'; n = _stn(k)
        assert set(n) == set(Q) and u in C, (k, sorted(n), sorted(Q))
        li = ''.join(f'<li><a href="{u}#{q}"><b>{N.get(q) or f"{q[0]}학년 {q[2]}학기"}</b><span>{re.sub(r"\(.*?\)( [×÷] \(.*?\))?", lambda m: m[0].replace(" ", chr(160)), t)}</span><i>{n[q]}차시</i></a></li>' for q, t in Q.items())
        return f'<section><a class="st-h" href="{u}"><img src="../../img/home/p-{im}.webp" width="600" height="440" alt=""><h3>{C[u][0]}</h3><small>{d}</small></a><ol>{li}</ol></section>'
    nav = '<nav class="st-n" aria-label="과목">' + ''.join(f'<a href="{j}.html"{" aria-current=page" if j == i else ""}>{n}<small>{len(l)}묶음</small></a>' for j, n, l, _, _ in STG) + '</nav>'
    return page('../../', '#9A520C', lcss() + head(f'차근차근 {nm}', '차근차근 시리즈', 'index.html') + nav + f'<div class="st{" st-1" if len(L) == 1 else ""}">' + ''.join(one(*x) for x in L) + '</div>')
def leaf(rel, s):
    """맨 아래 메뉴 쪽(영상 메뉴, 초등사회 활동 목록, 초등역사, 유튜브, 저작권, '아직 준비 중')에 같은 머리 — 본문은 그대로, 모양은 subj.css 끝 묶음"""
    up = '../' * rel.count('/'); h = re.sub(r'<.*?>', '', re.search(r'<h1[ >].*?</h1>', s, re.S)[0]).strip(); h = re.sub(r'^\W+', '', h)
    sub = re.search(r'<p class="sub">(.*?)</p>', s, re.S); sub = f'<p class="lf-n">{sub[1]}</p>' if sub else ''
    m = re.fullmatch(r'grade(\d)/(\w+)/(?:([\w-]*videos)/index|sem(\d))\.html', rel)
    if m:
        g, k = int(m[1]), m[2]; d = '../' + ('../' if m[3] else ''); nm = hm.SUB[k]
        if m[4]:
            o = '2' if m[4] == '1' else '1'; have = (ROOT / f'grade{g}/{k}/sem{o}/index.html').exists()
            t = ''.join(f'<a href="sem{q}/index.html">{q}학기</a>' if (ROOT / f'grade{g}/{k}/sem{q}/index.html').exists() else f'<span{" class=on" if q == m[4] else ""}>{q}학기</span>' for q in '12')
            hd = sj.head(g, k, up, d, f'<div class="sj-g"><p class="sj-m">{t}</p></div>'); sub = f'<p class="lf-e">{m[4]}학기 {nm} 수업 자료는 아직 없어요. ' + (f'<a href="sem{o}/index.html">{o}학기 자료 보기</a>' if have else f'<a href="index.html">{g}학년 {nm} 다른 자료 보기</a>') + '</p>'
        else: hd = sj.head(g, k, up, d).replace(f'href="{d}index.html">{g}학년 교실<', f'href="../index.html">{g}학년 {nm}<').replace(f'{g}학년 {nm}</h2>', ('분수 개념 영상' if m[3] != 'videos' else f'{g}학년 {nm} 영상') + '</h2>')
        return sj.wrap(g, k, up, hd + sub)
    m = re.fullmatch(r'grade(\d)/(\w+)/(dictation|region)/index\.html', rel)   # 학년 받아쓰기 메뉴 · 우리 지역 고르기
    if m:
        g, k = int(m[1]), m[2]
        return sj.wrap(g, k, up, lcss() + sj.head(g, k, up, '../../').replace(f'href="../../index.html">{g}학년 교실<', f'href="../index.html">{g}학년 {hm.SUB[k]}<').replace(f'>{g}학년 {hm.SUB[k]}</h2>', f'>{h}</h2>') + sub)
    if rel == 'common/dictation/index.html': return page(up, '#B23A30', lcss() + head(h, '기초 학습', '../index.html') + sub)
    if rel.startswith('common/social/'):
        g = re.search(r'g(\d)\.html', rel); n = ''.join(f'<a href="g{q}.html"' + (' aria-current="page"' if g and g[1] == str(q) else '') + f'>{q}학년</a>' for q in range(3, 7))
        return page(up, '#1F5F8B', head('초등사회 활동', '기초 학습', '../index.html', f'<div class="sj-g"><p class="sj-m">{n}</p></div>') + sub)
    b = {'common/history/index.html': ('기초 학습', '../index.html'), 'youtube/index.html': ('온라인 배움터', '../online/index.html')}.get(rel, ('첫 화면', up + 'index.html'))
    return page(up, '#2B4A7C', head(h, *b) + sub)

