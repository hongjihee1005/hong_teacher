#!/usr/bin/env python3
"""교실 도구 › 화면 캡처 · 부분 확대 · 띄워 두기 (2026-12-15 선생님 요청)

    python3 _build/lessontools/build.py      # lesson-tools/capture.html · zoom.html · pin.html · postit.html(포스트잇 보드, 따로 앱) · spot.html(화면 스팟, 따로 앱)

세 쪽은 같은 앱(ls.js)이고 끌어서 고른 뒤 먼저 하는 일만 다름(data-mode).
화면 연결은 getDisplayMedia, 띄워 두기는 Document Picture-in-Picture(크롬·엣지 116+, 다른 프로그램 위에도 떠 있음) →
안 되면 동영상 PIP → 작은 창. 찍은 화면은 이 기기 안에서만.
메뉴 lesson-tools/index.html은 손으로 고치는 메뉴(고친 뒤 apply_theme.py).
화면 틀은 교실 도구 _build/linktools/page.css를 같이 씀.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py lesson-tools/*.html (자동 보완 run_all.py에도 들어 있음).
"""
import re, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

PAGES = {
  'capture': dict(title='화면 캡처', ico='📸', hh='Win+Shift+S로 찍어 글자 적기', s3='이 창으로 돌아오기', s3s='글자·그리기 화면이 저절로 열려요',
      intro='Win+Shift+S로 어느 화면이든 끌어서 찍고 이 창으로 돌아오면, 찍은 그림에 바로 글자를 적거나 펜·화살표로 표시할 수 있어요.',
      note='<li>끌어서 고른 부분은 놓는 순간 캡처되어 저절로 복사돼요. 한글·PPT·패들렛 등에 바로 Ctrl+V로 붙여 넣을 수 있어요.</li>'
           '<li>캡처하면 글자·그리기 화면이 열려요. 글자(누른 곳에 적기)·펜·형광펜·네모·화살표, 색 6가지, 크기 3가지, 되돌리기가 있어요. 적은 뒤 \'그림 복사\'·\'그림 저장\'을 누르면 적은 것까지 함께 담겨요.</li>',
      foot='화면을 찍어 필요한 부분만 그림으로 저장하는 교실 도구입니다.'),
  'zoom': dict(title='부분 확대', ico='🔍', hh='Win+Shift+S로 찍어 크게 보기', s3='이 창으로 돌아오기', s3s='고른 부분이 화면 가득 크게 보여요',
      intro='화면에서 보여 주고 싶은 부분을 끌어서 고르면 크게 띄워요. 다른 프로그램을 열어도 늘 맨 위에 떠 있어요.',
      note='<li>크게 띄운 창은 크롬·엣지(116 이상)에서 다른 프로그램 위에도 늘 떠 있어요. 창 가장자리를 끌어 크기를 바꾸고, 마우스 휠이나 ＋로 더 키울 수 있어요. 다른 브라우저에서는 이 창 안에서 화면 가득 크게 보여 줘요.</li><li>Win+Shift+S로 찍고 돌아왔을 때는 먼저 이 창에서 크게 보이고, \'📌 맨 위에 크게 띄우기\'를 누르면 떠 있는 창이 돼요.</li><li>크게 보기에서 \'✏️ 글자·그리기\'를 누르면 그 부분에 글자를 적거나 표시할 수 있어요.</li><li>\'움직이는 화면으로\'를 켜면 고른 부분을 실시간으로 크게 보여 줘요(동영상·실험 장면). 같은 모니터를 크게 보면 거울처럼 겹쳐 보이니, 이때는 \'띄워 두기\'로 작게 띄워 쓰거나 모니터를 두 대 쓸 때 쓰세요.</li>',
      foot='화면에서 고른 부분을 크게 보여 주는 교실 도구입니다.'),
  'pin': dict(title='화면 띄워 두기', ico='📌', hh='Win+Shift+S로 찍어 맨 위에 띄우기', s3='돌아와서 띄우기 누르기', s3s='다른 프로그램 위에 늘 떠 있어요',
      intro='화면에서 고른 부분을 그림으로 만들어, 다른 프로그램을 열어도 늘 맨 위에 떠 있게 해요.',
      note='<li>띄운 그림은 크롬·엣지(116 이상)에서 다른 프로그램 위에도 늘 떠 있어요. 한 번에 하나만 띄울 수 있고, 새로 띄우면 앞의 것은 닫혀요.</li>'
           '<li>띄운 창 위에 마우스를 올리면 ＋·－(확대), 저장, 닫기 단추가 나와요. 가장자리를 끌어 크기를 바꾸세요.</li>'
           '<li>웨일·사파리 등에서는 동영상 창이나 보통 작은 창으로 열려 맨 위에 있지 않을 수 있어요.</li>',
      foot='고른 화면을 그림으로 만들어 늘 맨 위에 띄워 두는 교실 도구입니다.'),
}

# 사용법 영상(2026-12-23 선생님 요청) — lesson-tools/media/<이름>.mp4·.jpg, 녹화 대본 _build/lessontools/video/
VIDS = {'capture': 74, 'zoom': 55, 'pin': 57, 'postit': 72}
def vid(key):
    if key not in VIDS: return ''
    return (f'<details class="ls-more ls-vid"><summary>🎬 사용법 영상 보기 ({VIDS[key]}초)</summary>'
            f'<video controls preload="none" playsinline width="1280" height="720" poster="media/{key}.jpg"><source src="media/{key}.mp4" type="video/mp4"></video>'
            '<p class="ls-vidcap">실제 이 쪽을 눌러 가며 찍은 영상이에요. 수업 화면은 예시이고, 목소리는 AI 음성이에요.</p></details>')

def other(key):   # 쪽 위 밑줄 탭 — 세 쪽 + 포스트잇 보드(POSTIT, 아래)
    out = []
    for k, P in list(PAGES.items()) + [('spot', SPOT), ('postit', POSTIT)]:
        t = {'화면 캡처': '캡처', '부분 확대': '확대', '화면 띄워 두기': '띄워 두기', '포스트잇 보드': '포스트잇', '화면 스팟': '스팟'}[P['title']]
        out.append(f'<b aria-current="page">{t}</b>' if k == key else f'<a href="{k}.html">{t}</a>')
    return ''.join(out)

def build(key):
    P = PAGES[key]
    rep = {'{PIC}': {'capture': 'cap'}.get(key, key), '{VID}': vid(key), '{TITLE}': P['title'], '{ICO}': P['ico'], '{INTRO}': P['intro'], '{MODE}': key, '{OTHER}': other(key), '{NOTE}': P['note'], '{HH}': P['hh'], '{S3}': P['s3'], '{S3S}': P['s3s'],
           '{CSS}': rd(ROOT / '_build' / 'linktools' / 'page.css') + '\n' + rd(HERE / 'ls.css'),
           '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', P['foot']) + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(HERE / 'page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    s = s.replace('{APP}', rd(HERE / 'ls.js'))
    out = ROOT / 'lesson-tools' / f'{key}.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

# 포스트잇 보드(2026-12-16 선생님 요청: 화면 띄워 두기와 합치지 말고 따로 — 비교해 보고 필요 없으면 숨김)
# 원본 postit.html(틀)·postit.js(보드 앱)·board.css(보드 모양, 맨 위 창에도 그대로 넣음)·postit.css(쪽 모양)
POSTIT = dict(title='포스트잇 보드', ico='📝',
    intro='Win+Shift+S로 찍은 그림이나 글을 Ctrl+V로 붙이면, 다른 프로그램 위에 늘 떠 있는 작은 창에 포스트잇이 한 장씩 모여요.',
    foot='찍은 화면을 포스트잇으로 모아 늘 맨 위에 띄워 두는 교실 도구입니다.')

def build_postit():
    P = POSTIT
    rep = {'{VID}': vid('postit'), '{TITLE}': P['title'], '{ICO}': P['ico'], '{INTRO}': P['intro'], '{OTHER}': other('postit'),
           '{CSS}': rd(ROOT / '_build' / 'linktools' / 'page.css') + '\n' + rd(HERE / 'ls.css') + '\n' + rd(HERE / 'postit.css'),
           '{BOARDCSS}': rd(HERE / 'board.css'),
           '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', P['foot']) + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(HERE / 'postit.html')
    for k, v in rep.items(): s = s.replace(k, v)
    s = s.replace('{APP}', rd(HERE / 'postit.js'))
    return write(ROOT / 'lesson-tools' / 'postit.html', s)

# 화면 스팟(2026-12-31 선생님 요청) — 원본 spot.html(틀)·spot_core.js(스팟과 조절 줄, 즐겨찾기 단추에도 그대로 들어감)·spot.js(그림·PDF·화면 연결)·spot.css
SPOT = dict(title='화면 스팟', intro='보여 주고 싶은 곳에 색 동그라미를 비추거나, 그곳만 남기고 둘레를 어둡게 해요.',
    foot='보여 줄 곳에 스팟을 비추는 교실 도구입니다.', sample='media/spot-sample.webp')

def build_spot():
    P = SPOT
    rep = {'{TITLE}': P['title'], '{INTRO}': P['intro'], '{OTHER}': other('spot'), '{SAMPLE}': P['sample'],
           '{CSS}': rd(ROOT / '_build' / 'linktools' / 'page.css') + '\n' + rd(HERE / 'ls.css') + '\n' + rd(HERE / 'spot.css'),
           '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', P['foot']) + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(HERE / 'spot.html')
    for k, v in rep.items(): s = s.replace(k, v)
    return write(ROOT / 'lesson-tools' / 'spot.html', s.replace('{APP}', rd(HERE / 'spot_core.js') + '\n' + rd(HERE / 'spot.js')))

def write(out, s):
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    print(f'교실 도구 {sum(build(k) for k in PAGES) + build_postit() + build_spot()}쪽 다시 만듦')
