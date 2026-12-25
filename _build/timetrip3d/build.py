"""시간 여행 말판 3D(5·6학년 역사 연표 놀이, 2026-12-25). past.js(유물 카드·모형) · board.js(시간의 길) · main.js(놀이) · game.css · page.json · lines.json, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/timetrip3d/build.py <esbuild> → project/timetrip/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'timetrip', {}, [57, 0, 0, 64, 0, 0, 62, 0, 60, 0, 0, 0, 57, 0, 0, 0, 53, 0, 0, 60, 0, 0, 59, 0, 57, 0, 0, 0, 0, 0, 0, 0], '.36', CH=[[45, 52, 57, 60], [41, 53, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59]] * 2)
