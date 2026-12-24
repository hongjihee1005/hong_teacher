"""방탈출 3D 시작 화면(방마다 다른 틀). ST[방] = k 윗글 · t 제목 · nm 이름 칸 · tm 시간 칸 · go 시작 단추 · f 글꼴(Google Fonts) · cam 카메라(자리 xyz, 보는 곳 xyz) · d 꾸밈(장면 뒤) · d2 꾸밈(장면 앞) · lk 자물쇠 칸 이름
모양은 start/<방>.css. @숫자는 판 가운데에서 떨어진 거리(px)"""
import re, math
from pathlib import Path
H = Path(__file__).resolve().parent / 'start'
F = dict(plex='IBM+Plex+Sans+KR:wght@400;600', do='Do+Hyeon', han='Black+Han+Sans', bat='Gowun+Batang:wght@400;700', pen='Nanum+Pen+Script', song='Song+Myung', gae='Gaegu:wght@700')
svg = lambda box, body, c='', x='': f'<svg class="dc {c}" viewBox="0 0 {box}" aria-hidden="true" {x}>{body}</svg>'
dv = lambda c, t='': f'<div class="dc {c}" aria-hidden="true">{t}</div>'
P = lambda r, a: (r * math.cos(math.radians(a)), r * math.sin(math.radians(a)))
ST = {}
ST['submarine'] = dict(k='{g}학년', t='잠수함 탈출', go='<i></i>눌러서 시작', f='plex do', cam=[0, 2.5, 7.4, 0, 2.4, -2], d2=''.join(f'<i class="dc bo" style="transform:rotate({a}deg) translateY(-364px)"></i>' for a in range(0, 360, 30)))
ST['airport'] = dict(k='탑승권<b>{g}학년</b>', t='공항 탈출', nm='탑승객', tm='출발까지', go='탑승하기', f='plex', cam=[0, 2.6, 8.6, 0, 1.2, -2], d2='')
ST['castle'] = dict(k='{g}학년 용사에게', t='수학의 성', nm='이름', tm='제한 시간', go='봉인을<br>뜯는다', f='bat song', cam=[2.6, 2.6, 8, 2.6, 2.6, -2])
ST['detective'] = dict(k='{g}학년 수사 기록', t='사라진 트로피', nm='담당 탐정', tm='제한 시간', go='수사 시작', f='plex han pen', cam=[-.5, 3, 7.6, -.5, 2.9, -2], d=dv('tab', '탐정 사무소 사건') + dv('fold') + dv('ph'), d2=dv('cap', '사건 현장, 탐정 사무소') + dv('clip') + dv('note', '자료실 문이 수상함.<br>등 뒤도 꼭 볼 것!'))
ST['space'] = dict(k='{g}학년', t='우주선<br>탈출', nm='대원 이름 또는 모둠', tm='남은 산소', go='발사 준비', f='plex', cam=[-1.2, 3.6, 7.2, -1.2, 3.3, -2], d2=dv('br'))
ST['candy'] = dict(k='{g}학년', t='과자 가게', nm='이름', tm='시간', go='문 열기', f='', cam=[0, 2.6, 8.6, 0, 2.2, -2])
ST['museum'] = dict(k='{g}학년', t='수학 박물관', nm='관람객', tm='관람 시간', go='전시실로 들어가기', f='bat', cam=[0, 2.6, 8.2, 0, 2.6, -2], d=dv('spot') + dv('fr'))
ST['circus'] = dict(k='오늘 밤 단 한 번, {g}학년 특별 공연', t='서커스<br>탈출', nm='출연자', tm='공연 시간', go='막을 올려라', f='han do plex', cam=[-.4, 2.8, 7.6, -.4, 2.6, -2])
bub = lambda *L: ''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y, r in L)
ST['aquarium'] = dict(k='{g}학년', t='아쿠아리움<br>탈출', nm='이름 또는 모둠', tm='시간 제한', go='풍덩!', f='', cam=[-2.6, 2.7, 8.4, -2.6, 2.7, -2], d2=svg('800 800', '<path d="M0 0H600C520 90 690 170 610 270S500 420 600 520 700 690 590 800H0Z" fill="#5FC3DE" opacity=".45"/><path d="M0 0H560C470 100 640 180 560 290S460 430 550 540 640 700 540 800H0Z" fill="#0A4672"/>', 'wv', 'preserveAspectRatio="none"') + svg('800 800', bub((676, 640, 26), (720, 560, 15), (690, 500, 9), (640, 130, 13), (706, 210, 20)), 'bb'))
star = lambda n, w, h, s: ''.join(f'<circle cx="{int((math.sin(i * 12.9 + s) * 43758.5) % 1 * w)}" cy="{int((math.sin(i * 78.2 + s) * 24634.6) % 1 * h)}" r="{1 + i % 3 * .6}" fill="#FFF6D8" opacity="{.4 + i % 4 * .15}"/>' for i in range(n))
pine = lambda x, y, k: f'<path transform="translate({x} {y}) scale({k})" d="M0-150L34-96H20L50-48H30L64 0H-64L-30-48H-50L-20-96H-34Z"/>'
ST['camp'] = dict(k='{g}학년', t='숲속 캠핑장', nm='이름 또는 모둠', tm='시간 제한', go='지퍼를 연다', f='do', cam=[0, 2.4, 8.4, 0, 2.7, -2], d=svg('1600 800', star(60, 1600, 330, 31) + '<circle cx="1330" cy="150" r="46" fill="#FFF1C2"/><circle cx="1312" cy="138" r="42" fill="#12241F"/><g fill="#0B1915">' + ''.join(pine(60 + i * 118, 700, 1.4 + i * 7 % 5 * .22) for i in range(14)) + '</g><path d="M0 690C400 650 900 720 1600 680V800H0Z" fill="#081310"/>', 'bk', 'preserveAspectRatio="xMidYMax slice"'), d2=svg('720 600', '<path d="M360 20L700 570H20Z" fill="none" stroke="#C4651F" stroke-width="26" stroke-linejoin="round"/><path d="M360 20C330 220 220 430 96 570H20Z" fill="#E98A35"/><path d="M360 20C390 220 500 430 624 570H700Z" fill="#D9742A"/><path d="M360 20C330 220 220 430 96 570M360 20C390 220 500 430 624 570" fill="none" stroke="#8E4413" stroke-width="5"/><path d="M360 24V0" stroke="#6A3A1A" stroke-width="10" stroke-linecap="round"/>', 'tent dm'))
ST['bakery'] = dict(k='{g}학년', t='빵집 탈출', nm='이름 또는 모둠', tm='시간 제한', go='봉투 열기', f='bat do', cam=[2.3, 2.8, 8.4, 2.3, 2.8, -2], d2=svg('300 120', '<path d="M40 120C40 20 90 8 150 8S260 20 260 120" fill="none" stroke="#8B5A2E" stroke-width="13"/>', 'hd'))
ST['dino-high'] = dict(k='공룡 연구소<b>출입증</b>', t='공룡 연구소<br>탈출', nm='연구원', tm='출입 시간', go='출입증을 댄다', f='plex', cam=[0, 2.7, 8, 0, 2.7, -2], d=dv('ln') + dv('cd') + dv('hk'))
leaf = lambda x, y, r, k, c: f'<g transform="translate({x} {y}) rotate({r}) scale({k})" fill="{c}"><path d="M0 0C20-90 70-150 190-190C180-80 120-10 0 0Z"/><path d="M0 0L170-172" stroke="#0A2A14" stroke-width="4" opacity=".35"/></g>'
JG = [(-10, 830, 10, 2, '#0F4A22'), (60, 840, -30, 1.8, '#1C6B2E'), (180, 850, -20, 1.4, '#0F4A22'), (330, 850, -44, 1.2, '#1C6B2E'), (-30, 640, 26, 1.5, '#2B8A3C'), (-40, -30, 100, 1.9, '#0F4A22'), (150, -50, 96, 1.4, '#1C6B2E'), (-50, 160, 80, 1.3, '#2B8A3C')]
ST['dino-low'] = dict(k='{g}학년', t='공룡 전시실', nm='이름', tm='시간', go='쿵쿵, 들어가기', f='', cam=[0, 2.8, 8.6, 0, 3.6, -2], d2=svg('800 800', ''.join(leaf(*l) for l in JG), 'jl dm', 'preserveAspectRatio="xMinYMid meet"') + svg('800 800', '<g transform="translate(800 0) scale(-1 1)">' + ''.join(leaf(*l) for l in JG) + '</g>', 'jr dm', 'preserveAspectRatio="xMaxYMid meet"'))
def ammo(x, y, r, c):
    p = [(x + math.cos(a / 9) * r * (1 - a / 62), y + math.sin(a / 9) * r * (1 - a / 62)) for a in range(0, 60)]
    return f'<g fill="none" stroke="{c}" stroke-linecap="round"><path d="M' + 'L'.join(f'{a:.0f} {b:.0f}' for a, b in p) + f'" stroke-width="{r * .16:.0f}"/>' + ''.join(f'<path d="M{x + math.cos(t) * r * .86:.0f} {y + math.sin(t) * r * .86:.0f}L{x + math.cos(t) * r * 1.08:.0f} {y + math.sin(t) * r * 1.08:.0f}" stroke-width="{r * .07:.0f}"/>' for t in [i * .45 for i in range(12)]) + '</g>'
ST['dino-mid'] = dict(k='{g}학년', t='화석 발굴장', nm='발굴 대원', tm='발굴 시간', go='땅을 파 내려간다', f='han plex', cam=[0, 2.6, 9, 0, 1.9, -2], d2=svg('1600 460', '<path d="M0 40C300 0 500 70 820 34S1350 60 1600 20V460H0Z" fill="#C98B4B"/><path d="M0 200C260 170 560 230 860 190S1400 220 1600 180V460H0Z" fill="#8F5227"/><path d="M0 330C320 300 600 360 900 322S1380 350 1600 312V460H0Z" fill="#4E2A14"/>' + '<g class="hm">' + ammo(1380, 268, 44, '#D9A56A') + '<path d="M1090 120h120M1080 108a13 13 0 1 1 10 12a13 13 0 1 1-10-12M1220 108a13 13 0 1 0-10 12a13 13 0 1 0 10-12" stroke="#F6E3BE" stroke-width="15" fill="#F6E3BE" stroke-linecap="round" transform="translate(170 0) rotate(-9 1150 120)"/>' + ammo(210, 398, 24, '#A8743F') + '</g>' + ''.join(f'<circle cx="{(i * 271) % 1600}" cy="{70 + (i * 97) % 380}" r="{3 + i % 4 * 2}" fill="#2B1408" opacity=".18"/>' for i in range(40)), 'sg', 'preserveAspectRatio="none"'))
exec((H.parent / 'start3d_b.py').read_text(encoding='utf-8')) if (H.parent / 'start3d_b.py').exists() else None
def css(i):
    """방 규칙이 게임 바탕 규칙(.tl-stage h2 따위)을 이기도록 .st 를 앞에 붙임"""
    c = (H / (i + '.css')).read_text(encoding='utf-8'); c = re.sub(r'(^|[},\n])\.st-', r'\1.st .st-', c); c = (H / 'base.css').read_text(encoding='utf-8') + c
    return re.sub(r'@(-?\d+)', r'calc(50% + \1px)', re.sub(r'(^|[},\n])\.mo ', r'\1.st.mo ', c))
def fonts(i): return ''.join('&family=' + F[k] for k in ST[i].get('f', '').split())
