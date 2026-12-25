"""세계 일주 3D(3~6학년 세계 여러 나라 말판 놀이, 2026-12-25). nation.js(나라 28곳·상징물) · board.js(지구본) · main.js(놀이) · geo/(지도·국기 그림, bake.js로 구움) · game.css · page.json · lines.json, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/world3d/build.py <esbuild> → project/world/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'world', dict(L=mk.b64(H / 'geo/land.webp'), F={f.stem: mk.b64(f) for f in sorted((H / 'geo/flags').glob('*.webp'))}), [72, 0, 76, 79, 0, 0, 81, 79, 0, 0, 76, 0, 74, 0, 72, 0, 69, 0, 72, 76, 0, 0, 74, 72, 0, 0, 67, 0, 72, 0, 0, 0], '.25')
