"""앱 '교실 밖 선생님 지킴이'(2027-01-01) — python3 build.py <출력 폴더> → 비공개 견본, python3 build.py <출력 폴더> app → 폰에 넣는 앱(app/의 설치·인터넷 없이 쓰기를 더함).
page.html 화면과 호루라기 소리 / lines.py 장소별 문장·줄 서기 24문장·번호 / voice.json 말마다 mp3 안의 시작·길이(초) / web/ 그림과 목소리(Supertonic 3, 두 가지).
띄어 읽는 자리는 breaks.py(rec_br.py → pick_br.py가 그 자리에서만 쉬는 녹음을 고름), 말과 말을 잇는 틈은 page.html의 tie(). 문장을 바꾸면 rec.py로 녹음해 이어 붙인 mp3와 voice.json을 함께 바꿀 것. 물건 그림은 art/scene.html(three.r159.min.js를 three.js로 옆에 두고 shoot.js·shootf.js) → webp."""
import json, base64, sys, pathlib, shutil, hashlib
from lines import L, P
H = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(sys.argv[1]); shutil.copytree(H / 'web', O, dirs_exist_ok=True)
s = (H / 'page.html').read_text('utf-8').replace('{LOGO}', 'data:image/webp;base64,' + base64.b64encode((H.parent / 'logo/logo96.webp').read_bytes()).decode()).replace('{AUD}', json.dumps(json.loads((H / 'voice.json').read_text('utf-8')), ensure_ascii=False)).replace('{PLACES}', json.dumps(P, ensure_ascii=False)).replace('{SAY}', json.dumps({k: t for k, t in L.items() if k != t}, ensure_ascii=False))

if 'app' in sys.argv[2:]:
    A = H / 'app'; R = lambda f: (A / f).read_text('utf-8'); D = '운동장과 체험학습에서 줄 세우기, 자주 하는 말, 호루라기, 번호 확인, 모이는 시간을 폰 하나로. 인터넷이 없어도 돼요.'
    def sub(a, b):
        global s
        assert s.count(a) == 1, (s.count(a), a[:60]); s = s.replace(a, b)
    i = s.index('<meta name="claude:search"'); s = s[:i] + '<meta name="description" content="' + D + '">' + s[s.index('\n', i):]
    i = s.index('<link rel="stylesheet" href="https://cdn'); s = s[:i] + '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon/i192.png"><link rel="apple-touch-icon" href="icon/apple.png"><meta name="theme-color" content="#10294a"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="교실 밖 선생님 지킴이"><meta name="format-detection" content="telephone=no"><meta property="og:title" content="교실 밖 선생님 지킴이"><meta property="og:description" content="' + D + '">' + s[s.index('\n', i):]
    sub('width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover'); sub('</style></head>', R('app.css') + '</style></head>')
    sub('<small>견본</small>', ''); sub("hj-jikimi-demo1", 'hj-jikimi-v1'); sub('이 견본에서는 마이크를 쓸 수 없어요. 폰의 클로드 앱 대신 크롬이나 사파리로 열어 보세요.', '마이크를 쓸 수 없어요. 폰 설정에서 마이크를 허락해 주세요.')
    sub('<button class="b" id="ok">', '<h3>이 앱</h3><div id="appi"></div><button class="b" id="ok">'); sub('\n}\n</script></body>', '\n' + R('app.js') + '}\n</script></body>')
    assert '견본' not in s and 'https://cdn' not in s
    shutil.copytree(A / 'icon', O / 'icon', dirs_exist_ok=True); I = lambda f, n, p: {'src': 'icon/' + f, 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': p}
    (O / 'manifest.webmanifest').write_text(json.dumps({'id': './', 'name': '교실 밖 선생님 지킴이', 'short_name': '교실 밖 선생님 지킴이', 'description': D, 'lang': 'ko', 'start_url': './', 'scope': './', 'display': 'standalone', 'background_color': '#174a24', 'theme_color': '#10294a', 'icons': [I('i192.png', 192, 'any'), I('i512.png', 512, 'any'), I('mask.png', 512, 'maskable')]}, ensure_ascii=False, indent=1), 'utf-8')
(O / 'index.html').write_text(s, 'utf-8')
if 'app' in sys.argv[2:]:
    F = {p.relative_to(O).as_posix(): hashlib.md5(p.read_bytes()).hexdigest()[:10] for p in sorted(O.rglob('*')) if p.is_file() and p.suffix in ('.html', '.webp', '.woff2', '.mp3', '.png', '.webmanifest')}
    (O / 'sw.js').write_text(R('sw.js').replace('{FILES}', json.dumps(F)), 'utf-8'); (O / '.nojekyll').write_text('')
    print(len(F), '개 파일', round(sum((O / p).stat().st_size for p in F) / 1e6, 1), 'MB')
