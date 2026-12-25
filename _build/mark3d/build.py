"""3D 화면 로고(초등교사 홍지희) 만들기.
core.js(로고를 3D 그림 안에 그리는 렌더러) + logo.webp →
 · mark.mjs — 묶어 만드는 3D 게임(방탈출·말판 놀이 등)이 `import { HJRenderer }`로 씀
 · common/lib/three.min.js — three.js r159(three.r159.min.js, MIT) 뒤에 HJRenderer를 붙인 것. 이 파일을 쓰는 화면은 모두 `new T.HJRenderer(…)`로 그리므로 다른 three.js로 바꾸면 3D가 열리지 않음.
 · flat.js(원본 flat.src.js) — CSS로 만든 3D(루빅스 큐브 학습관·우리 반 교실 주사위·동전)와 룰렛. 로고가 든 배경 그림이 없으면 물건 크기가 0
쓰는 법: python3 _build/mark3d/build.py <esbuild> → 그 뒤 3D 게임을 다시 빌드"""
import base64, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]; es = (sys.argv[1:] or ['esbuild'])[0]
D = 'data:image/webp;base64,' + base64.b64encode((H / 'logo.webp').read_bytes()).decode(); k = 7
for c in D: k = (k * 31 + ord(c)) % 2**32
(H / 'mark.mjs').write_text(f"/* build.py가 만든 파일 — 직접 고치지 말 것(core.js) */\nimport * as THREE from 'three';\nimport {{ make }} from './core.js';\nexport const HJRenderer = make(THREE, '{D}', {k});\n", encoding='utf-8')
(H / 'flat.js').write_text((H / 'flat.src.js').read_text(encoding='utf-8').replace('{D}', D).replace('{K}', str(k)), encoding='utf-8')
t = H / '_lib.mjs'; t.write_text(f"import {{ make }} from './core.js';\nTHREE.HJRenderer = THREE.WebGLRenderer = make(Object.assign({{}}, THREE), '{D}', {k});\n", encoding='utf-8')
r = subprocess.run([es, str(t), '--bundle', '--minify', '--format=iife', '--charset=utf8'], capture_output=True, text=True); t.unlink()
if r.returncode: sys.exit(r.stderr)
o = ROOT / 'common/lib/three.min.js'; o.write_text((H / 'three.r159.min.js').read_text(encoding='utf-8').rstrip() + '\n/* 초등교사 홍지희 로고 — _build/mark3d */\n' + r.stdout, encoding='utf-8'); print(o, o.stat().st_size // 1024, 'KB')
