"""방탈출 3D 글꼴(2026-12-24 선생님 요청 '주제나 영역, 방식, 디자인에 따라서 가장 어울리게')
제목 글꼴 t 는 31개 방이 모두 다름(겹치지 않게). d = 놀이 화면 제목·단추·3D 간판(작아도 읽히는 것), b = 문제·단서 글(읽기 쉬운 것만), ts = 제목 크기 배수, sk = 가는 글꼴에 더하는 두께(px), sb = 시작 화면 글"""
import re
#      이름: (굵기, 글자 너비 em)
W = {'Bagel Fat One': (400, .84), 'Black And White Picture': (400, .75), 'Black Han Sans': (400, .81), 'Diphylleia': (400, .93), 'Do Hyeon': (400, .74), 'Dokdo': (400, .67), 'Dongle': (700, .5), 'East Sea Dokdo': (400, .56), 'Gaegu': (700, .79), 'Gamja Flower': (400, .76), 'Gasoek One': (400, .87),
     'Gothic A1': (800, .97), 'Gowun Batang': (700, .88), 'Gowun Dodum': (400, .88), 'Grandiflora One': (400, .91), 'Cute Font': (400, .58), 'Hahmlet': (700, .9), 'Hi Melody': (400, .76), 'IBM Plex Sans KR': (600, .87), 'Jua': (400, .79), 'Kirang Haerang': (400, .67), 'Nanum Brush Script': (400, .57), 'Nanum Gothic Coding': (700, .95),
     'Nanum Myeongjo': (800, .91), 'Nanum Pen Script': (400, .55), 'Noto Serif KR': (900, .93), 'Orbit': (400, .87), 'Poor Story': (400, .77), 'Single Day': (400, .77), 'Song Myung': (400, .84), 'Stylish': (400, .75), 'Sunflower': (700, .87), 'Yeon Sung': (400, .66), 'Gugi': (400, .92), 'Nanum Gothic': (700, .87), 'Noto Sans KR': (700, .88)}
AX = {'Gaegu': '400;700', 'Gothic A1': '400;800', 'Gowun Batang': '400;700', 'Hahmlet': '400;700', 'IBM Plex Sans KR': '400;600', 'Nanum Gothic Coding': '400;700', 'Nanum Myeongjo': '400;800', 'Noto Serif KR': '400;900', 'Sunflower': '500;700', 'Dongle': '400;700', 'Nanum Gothic': '400;700', 'Noto Sans KR': '500;700'}
P, D, B = 'IBM Plex Sans KR', 'Gowun Dodum', 'Gowun Batang'
FT = {
 'airport': dict(t=P, b='Gothic A1'), 'aquarium': dict(t='Dongle', ts=1.5, d='Jua', b=D), 'bakery': dict(t=B, b=B), 'camp': dict(t='Gamja Flower', sk=1.6, ts=1.12, b=D),
 'candy': dict(t='Bagel Fat One', b='Jua'), 'castle': dict(t='Song Myung', b=B), 'circus': dict(t='Gasoek One', ts=.92, lh=.98, d='Do Hyeon', b=P), 'detective': dict(t='Black And White Picture', ts=1.12, sk=.8, d='Nanum Myeongjo', b=B),
 'dino-high': dict(t='Gothic A1', ts=.94, b='Gothic A1'), 'dino-low': dict(t='Dokdo', ts=1.3, d='Jua', b=D, sb='Jua'), 'dino-mid': dict(t='East Sea Dokdo', ts=1.4, d='Do Hyeon', b=P), 'farm': dict(t='Cute Font', ts=1.18, sk=2.2, d='Sunflower', b=D),
 'greenhouse': dict(t='Diphylleia', sk=1.2, d='Stylish', b=B), 'history': dict(t='Nanum Brush Script', ts=1.6, sk=.8, d='Song Myung', b=B), 'lab': dict(t='Gaegu', ts=1.05, b=P), 'library': dict(t='Hahmlet', ts=.95, b='Hahmlet'),
 'museum': dict(t='Nanum Myeongjo', b='Nanum Myeongjo'), 'park-high': dict(t='Sunflower', ts=.9, b=P), 'park-low': dict(t='Kirang Haerang', ts=1.16, b=D), 'park-mid': dict(t='Black Han Sans', b=P),
 'pirate-high': dict(t='Stylish', ts=1.14, sk=1.6, b=D), 'pirate-low': dict(t='Jua', b='Jua'), 'pirate-mid': dict(t='Yeon Sung', ts=1.2, b=B), 'school-high': dict(t='Grandiflora One', sk=1.3, ts=.95, d='Orbit', b=D),
 'school-low': dict(t='Hi Melody', sk=1.2, ts=1.05, b=D, sb='Hi Melody'), 'school-mid': dict(t='Noto Serif KR', ts=.92, b=P), 'space': dict(t='Orbit', sk=2.4, ts=.95, b=P), 'station': dict(t='Nanum Gothic Coding', b=P),
 'submarine': dict(t='Do Hyeon', b=P), 'toy': dict(t='Single Day', ts=1.04, lh=1, sk=1, b=D), 'zoo': dict(t='Poor Story', ts=1.06, sk=2.6, b=D)}
assert len({v['t'] for v in FT.values()}) == len(FT), '제목 글꼴이 겹침'
# n = 이야기·크게 보기 창·탈출 화면의 글. 31개 방이 모두 다름(2026-12-24 선생님 '글자체도 같은거 같은데'). c = 문제 글만 더 읽기 쉬운 글꼴로
NF = {'airport': 'Gothic A1', 'aquarium': 'Cute Font', 'bakery': 'Gaegu', 'camp': 'Poor Story', 'candy': 'Bagel Fat One', 'castle': 'Noto Serif KR', 'circus': 'Nanum Gothic', 'detective': 'Hahmlet', 'dino-high': 'Noto Sans KR', 'dino-low': 'Dongle', 'dino-mid': 'Do Hyeon', 'farm': 'Nanum Pen Script',
 'greenhouse': 'Grandiflora One', 'history': 'Song Myung', 'lab': 'Gowun Dodum', 'library': 'Gowun Batang', 'museum': 'Nanum Myeongjo', 'park-high': 'Sunflower', 'park-low': 'Kirang Haerang', 'park-mid': 'Black Han Sans', 'pirate-high': 'Stylish', 'pirate-low': 'Jua', 'pirate-mid': 'Yeon Sung',
 'school-high': 'Diphylleia', 'school-low': 'Hi Melody', 'school-mid': 'IBM Plex Sans KR', 'space': 'Orbit', 'station': 'Nanum Gothic Coding', 'submarine': 'Gugi', 'toy': 'Single Day', 'zoo': 'Gamja Flower'}
NC = {'candy': 'Jua', 'park-mid': 'IBM Plex Sans KR', 'park-low': 'Gowun Dodum', 'submarine': 'IBM Plex Sans KR'}
assert set(NF) == set(FT) and len(set(NF.values())) == len(NF), '본문 글꼴이 겹침'
def body(i):
    t = g(i)[0]; o = ''
    def one(sel, n, sizes):
        w = {'Noto Serif KR': 400, 'Gowun Batang': 700, 'Noto Sans KR': 500}.get(n, W[n][0]); k = max(.94, min(1.62, (.95 if n == 'Kirang Haerang' else .86) / W[n][1])); th = n in ('Grandiflora One', 'Diphylleia', 'Orbit', 'Hi Melody')
        r = f"{sel}{{font-family:{fam(n)}!important;font-weight:{w}!important;" + ('-webkit-text-stroke:.6px currentColor;' if th else '') + '}'
        for q, z, lh in sizes: r += f"{q}{{font-size:calc({z}*{k:.2f})!important" + (f';line-height:{lh / max(1, k):.2f}!important' if lh else '') + '}'
        return r
    A = '.v3-pl '; X = A + '.es-win '
    o += one(f'{A}:is(.es-sline,.es-swho),{X}:is(.es-wline,.es-bnm,.es-outro,.es-stats small,.es-stats b,.es-code small,.es-code b,.es-when,.es-again,.es-wans)', NF[i], [(A + '.es-sline', 'clamp(20px,2vw,29px)', 1.5), (X + '.es-wline', 'var(--so,17px)', 1.4), (X + '.es-outro', 'var(--so,17px)', 1.45), (X + ':is(.es-stats,.es-code) small', 'var(--ss,14px)', 1.2), (X + '.es-stats b', 'var(--sb,25px)', 1.2), (X + '.es-code b', 'var(--sk,30px)', 1.2), (X + ':is(.es-when,.es-again,.es-wans)', '14px', 1.3)])
    o += one(f'{A}.es-card :is(.es-look,.es-lq,.es-need p,.es-used,.es-lh p,.es-after p)', NC.get(i, NF[i]), [(A + '.es-card :is(.es-look,.es-need p,.es-used,.es-lh p,.es-after p)', '17.5px', 1.45), (A + '.es-card .es-lq', '19px', 1.45)])
    if i in ('park-low', 'submarine'): o += one(f'{A}.es-stg .es-sub .es-sline,{X}.es-wtx :is(.es-wline,.es-outro,.es-when,.es-again)', NC[i], [(A + '.es-stg .es-sub .es-sline', 'clamp(20px,2vw,29px)', 1.5), (X + '.es-wtx :is(.es-wline,.es-outro)', 'var(--so,17px)', 1.45)])  # 문장이 읽기 어려운 글꼴은 숫자에만
    f = FT[i]; k = max(.9, min(1.5, .8 / W[t][1]))
    if i in ('bakery', 'candy', 'lab', 'library', 'farm', 'detective', 'museum-', 'pirate-high', 'pirate-mid', 'submarine', 'park-mid', 'park-high', 'school-low', 'toy', 'zoo', 'space'): o += '@media(min-width:1200px) and (min-height:700px){' + X + '{--so:19.5px;--sk:33px}}'
    return o + f"{X}.es-bigt{{font-family:{fam(t)}!important;font-weight:{W[t][0]}!important;font-size:calc(clamp(30px,3.2vw,46px)*{k:.2f})!important;line-height:{1.25 / max(1, k):.2f}!important" + (f";-webkit-text-stroke:{min(1.4, f['sk'])}px currentColor" if f.get('sk') else '') + '}\n'
BK = "'Apple SD Gothic Neo','Malgun Gothic',sans-serif"
def fam(n): return f"'{n}',{BK}"
def g(i): f = FT[i]; return f['t'], f.get('d', f['t']), f['b'], f.get('sb', f['b'])
def link(i, more=()):
    return ''.join('&family=' + n.replace(' ', '+') + (':wght@' + AX[n] if n in AX else '') for n in dict.fromkeys([*g(i), NF[i], NC.get(i, NF[i]), *more]) if n not in ('Jua', 'Gowun Dodum'))
def page(css, i):
    t, d, b, _ = g(i); a = "--display:'Jua'"; z = "--body:'Gowun Dodum'"; assert a in css and z in css
    return css.replace(a, f"--display:'{d}'").replace(z, f"--body:'{b}'")
def scale(css, i):
    """제목·단추 글자 크기를 글꼴 폭에 맞춰 바꿈"""
    ts = FT[i].get('ts', 1); gs = max(.84, min(1.2, .79 / W[g(i)[1]][1]))
    def one(m):
        sel, body = m[1], m[2]; k = ts if re.search(r'\.st-t( i)?$', sel) else gs if re.search(r'\.st-go$', sel) else 1
        return m[0] if k == 1 else sel + '{' + re.sub(r'(font-size:|font:\d+ )([\d.]+)px', lambda q: f'{q[1]}{float(q[2]) * k:.1f}px', body) + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', one, css)
def tail(i):
    f = FT[i]; t, d, b, sb = g(i); sk = f.get('sk'); lh = f.get('ts', 1)
    return (f".es-time{{font-family:{fam(b)};font-weight:700}}.st{{font-family:{fam(sb)}}}.st .st-t,.st .st-t i{{font-family:{fam(t)};font-weight:{W[t][0]}" + (f";-webkit-text-stroke:{sk}px currentColor;paint-order:stroke" if sk else '') + f"}}.st .st-t{{line-height:{f.get('lh') or max(.84, 1.14 / lh):.2f}}}.st .st-go{{font-family:{fam(d)};font-weight:{W[d][0]}" + (';-webkit-text-stroke:.8px currentColor' if sk and d == t else '') + '}\n')
def view(js, i):
    """3D 간판 글자"""
    d = g(i)[1]; w, k = W[d]; k = min(1, .8 / k); w = 700 if w == 400 and d not in ('Bagel Fat One', 'Black Han Sans') else w
    js, n = re.subn(r'700 \$\{(\w+)\}px Jua\b', lambda m: f'{w} ${{{m[1]}*{k:.2f}}}px {d}', js); js, m = re.subn(r'700 (\d+)px Jua\b', lambda m: f'{w} {float(m[1]) * k:.0f}px {d}', js); assert m, (n, m)
    return js, f'{w} 40px "{d}"'
def chars(*L): return ''.join(sorted(set(re.sub(r'[^가-힣0-9A-Za-z.,!?~%+×÷=:]', '', ''.join(L)))))
