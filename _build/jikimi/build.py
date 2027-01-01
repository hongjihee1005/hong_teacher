"""앱 '교실 밖 선생님 지킴이' 견본(2027-01-01) — python3 build.py <출력 폴더> → index.html 한 장.
page.html(화면·호루라기 소리) + s_a·s_b.mp3(인공지능 목소리 두 가지, Supertonic 3) + voice.json(말마다 시작·길이 초).
안내말을 바꾸면 lines.py를 고치고 rec.py로 다시 녹음한 뒤 이어 붙여 mp3와 voice.json을 함께 바꿀 것."""
import json, base64, sys, pathlib
from lines import P
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode(p.read_bytes()).decode()
M = json.loads((H / 'voice.json').read_text('utf-8'))
A = {v: {'d': b(H / f's_{v}.mp3'), 'm': M[v]} for v in 'ab'}
s = (H / 'page.html').read_text('utf-8').replace('{LOGO}', 'data:image/webp;base64,' + b(H.parent / 'logo/logo96.webp')).replace('{AUD}', json.dumps(A, ensure_ascii=False)).replace('{PLACES}', json.dumps(P, ensure_ascii=False))
(pathlib.Path(sys.argv[1]) / 'index.html').write_text(s, 'utf-8')
