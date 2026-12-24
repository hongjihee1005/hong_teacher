"""수학 장터 3D(1~6학년 수학 말판 놀이, 2026-12-25). calc.js(식 계산) · board.js(장터) · main.js(놀이) · game.css · page.json · lines.json, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/market3d/build.py <esbuild> → project/market/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'market', {}, [67, 0, 69, 72, 0, 69, 67, 0, 64, 0, 67, 0, 69, 0, 0, 0, 72, 0, 74, 76, 0, 74, 72, 0, 69, 0, 72, 0, 67, 0, 0, 0], '.27')
