"""앱 '교실 밖 선생님 지킴이' 견본(2027-01-01) — python3 build.py <출력 폴더> → index.html + img/ + s_a·s_b.mp3.
page.html 화면과 호루라기 소리 / lines.py 장소별 문장·줄 서기 24문장·번호 / voice.json 말마다 mp3 안의 시작·길이(초) / web/ 그림과 목소리(Supertonic 3, 두 가지).
문장을 바꾸면 rec.py로 녹음해 이어 붙인 mp3와 voice.json을 함께 바꿀 것. 물건 그림은 art/scene.html(three.r159.min.js를 three.js로 옆에 두고 shoot.js·shootf.js) → webp."""
import json, base64, sys, pathlib, shutil
from lines import L, P
H = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(sys.argv[1]); shutil.copytree(H / 'web', O, dirs_exist_ok=True)
s = (H / 'page.html').read_text('utf-8').replace('{LOGO}', 'data:image/webp;base64,' + base64.b64encode((H.parent / 'logo/logo96.webp').read_bytes()).decode()).replace('{AUD}', json.dumps(json.loads((H / 'voice.json').read_text('utf-8')), ensure_ascii=False)).replace('{PLACES}', json.dumps(P, ensure_ascii=False)).replace('{SAY}', json.dumps({k: t for k, t in L.items() if k != t}, ensure_ascii=False))
(O / 'index.html').write_text(s, 'utf-8')
