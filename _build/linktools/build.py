#!/usr/bin/env python3
"""교실 도구 › QR 코드 만들기 · 인터넷 주소 줄이기 (2026-12-02) · PDF 자르기·합치기 (2026-12-24 선생님 요청)

    python3 _build/linktools/build.py      # qr/index.html · shorturl/index.html

QR은 이 기기 안에서 만듦(qrcode-generator MIT, _build/class/qr.min.js). 주소 줄이기는 무료 서비스 is.gd에 주소를 보냄(브라우저에서 바로, CORS 허용 확인함).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 들어 있음).
"""
import re, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

TABS = lambda on: '<nav class="wk-tabs" aria-label="주소 나누기">' + ('<b aria-current="page">QR 코드</b><a href="../shorturl/index.html">짧은 주소</a>' if on == 'qr' else '<a href="../qr/index.html">QR 코드</a><b aria-current="page">짧은 주소</b>') + '</nav>'
QR_BODY = TABS('qr') + '''<div class="wk-s">
<label class="lt-lab" for="qT">주소나 글</label>
<textarea class="lt-in" id="qT" placeholder="https:// 로 시작하는 주소나, 아이들에게 보여 줄 글"></textarea>
<label class="lt-lab" for="qC">아래에 쓸 이름 <small>없어도 돼요</small></label>
<input class="lt-in" id="qC" placeholder="예: 3-2 학급 누리집">
<div class="lt-lab" id="qEl">촘촘함</div>
<div class="wk-seg" role="radiogroup" aria-labelledby="qEl">
<label><input type="radio" name="ec" value="L"><span>성글게</span></label><label><input type="radio" name="ec" value="M" checked><span>알맞게</span></label><label><input type="radio" name="ec" value="H"><span>튼튼하게</span></label></div>
<p class="wk-hint">튼튼하게 만들면 조금 가려져도 읽히지만 점이 촘촘해져요.</p></div>
<details class="wk-n"><summary>알아 두기</summary><ul class="lt-note">
<li>QR 코드는 이 기기 안에서 만들어요. 적은 글은 어디로도 보내지 않아요.</li>
<li>주소가 길면 점이 촘촘해져 잘 안 읽혀요. 그럴 땐 <a href="../shorturl/index.html">짧은 주소</a>로 만든 뒤 넣으세요.</li>
<li>'화면에 크게 띄우기'는 TV·전자칠판에 띄워 학생이 휴대폰으로 찍게 할 때 써요.</li></ul></details>
</div>
<div class="wb-r">
<div class="wk-d wk-qr"><div class="lt-qr" id="qOut"></div><p class="lt-msg" id="qMsg"></p>
<div class="wk-act"><button class="lt-btn go qneed" type="button" id="qFull">화면에 크게 띄우기</button><button class="lt-btn qneed" type="button" id="qPrint">인쇄</button><button class="lt-btn qneed" type="button" id="qCopy">그림 복사</button><button class="lt-btn qneed" type="button" id="qPng">PNG</button><button class="lt-btn qneed" type="button" id="qSvg">SVG</button></div></div>'''

SHORT_BODY = TABS('short') + '''<div class="wk-s">
<label class="lt-lab" for="sU">긴 주소</label>
<input class="lt-in" id="sU" type="url" inputmode="url" placeholder="https://… 여기에 붙여 넣기" autocomplete="off">
<label class="lt-lab" for="sN">원하는 이름 <small>없어도 돼요, 영어·숫자 5~30자</small></label>
<div class="wk-pre"><span>is.gd/</span><input class="lt-in" id="sN" placeholder="hong32class" autocomplete="off"></div>
<button class="lt-btn go wk-go" type="button" id="sGo">짧게 만들기</button>
<p class="lt-msg" id="sMsg"></p></div>
<details class="wk-n"><summary>알아 두기</summary><ul class="lt-note">
<li>무료 서비스 <a href="https://is.gd" target="_blank" rel="noopener">is.gd</a>로 만들어요. 적은 주소는 is.gd로 보내지고, 짧은 주소는 누구나 열 수 있어요.</li>
<li>한 번 만든 짧은 주소는 지우거나 바꿀 수 없어요. 개인 정보가 들어 있는 주소(설문 결과·성적 등)는 넣지 마세요.</li>
<li>학교 망에서 is.gd가 막혀 있으면 만들 수 없어요.</li>
<li>만든 주소는 이 기기에만 기록돼요(최근 30개).</li></ul></details>
</div>
<div class="wb-r">
<div class="wk-d wk-sh"><div id="sOut"><p class="wk-e">만든 주소가 여기에 크게 나와요.<br>칠판에 옮겨 적거나 학생이 따라 치기 좋아요.</p></div>
<div class="wk-hist"><h2>이 기기에서 만든 주소</h2><ul class="lt-hist" id="sHist"></ul><button class="lt-btn" type="button" id="sClr">기록 지우기</button></div></div>'''

PAGES = {
  'qr': dict(title='QR 코드 만들기', img='qr', ico='🔳', body=QR_BODY, app='qr.js',
             intro='주소나 글을 적으면 바로 QR 코드가 나와요. 크게 띄우거나, 저장하거나, 인쇄할 수 있어요.',
             foot='주소나 글을 QR 코드로 바꾸는 교실 도구입니다.'),
  'shorturl': dict(title='인터넷 주소 줄이기', img='link', ico='🔗', body=SHORT_BODY, app='short.js',
             intro='긴 인터넷 주소를 짧은 주소로 바꿔요. 칠판에 쓰거나 학생이 따라 치기 쉬워요.',
             foot='긴 인터넷 주소를 짧게 줄이는 교실 도구입니다.'),
  'pdf': dict(title='PDF 자르기·합치기', img='pdf', ico='📑', body=None, app='pdf.js', css='pdf.css',
             intro='여러 PDF·그림을 하나로 합치거나, 필요한 쪽만 골라내고 여러 파일로 나눠요. 파일은 이 기기 안에서만 다뤄요.',
             foot='PDF를 자르고 합치는 교실 도구입니다.'),
}
PAGES['pdf']['body'] = rd(HERE / 'pdf_body.html')

def build(key):
    P = PAGES[key]
    rep = {'{TINT}': {'qr': '#E8EFF9', 'link': '#FAF1E1', 'pdf': '#F9ECEF'}[P['img']], '{IMG}': P['img'], '{TITLE}': P['title'], '{ICO}': P['ico'], '{INTRO}': P['intro'], '{DESC}': P['intro'], '{BODY}': P['body'],
           '{CSS}': rd(HERE / 'page.css') + (rd(HERE / P['css']) if P.get('css') else ''), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', P['foot']) + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(HERE / 'page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    s = s.replace('{QRLIB}', rd(ROOT / '_build' / 'class' / 'qr.min.js') if key in ('qr', 'shorturl') else '').replace('{COMMON}', rd(HERE / 'common.js')).replace('{APP}', rd(HERE / P['app']))
    out = ROOT / key / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    print(f'QR·주소 줄이기·PDF {sum(build(k) for k in PAGES)}쪽 다시 만듦')
