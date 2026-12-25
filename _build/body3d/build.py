"""몸속 탐험 3D(5·6학년 우리 몸의 구조와 기능 말판 놀이, 2026-12-25). body.js(길·기관·문제) · organ.js(몸과 기관 모형) · main.js(놀이) · game.css · page.json · lines.json, 공통 틀 ../board3d/(모형 겉면은 sdf.js)
쓰는 법: NODE_PATH=<node_modules> python3 _build/body3d/build.py <esbuild> → project/body/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'body', {}, [60, 0, 0, 67, 0, 0, 72, 0, 0, 71, 0, 67, 0, 0, 64, 0, 62, 0, 0, 69, 0, 0, 74, 0, 0, 72, 0, 67, 0, 0, 0, 0], '.27')
