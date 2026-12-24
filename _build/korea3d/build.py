"""우리나라 한 바퀴 3D(사회 보드게임, 3~6학년, 2026-12-25 선생님 요청 '말판여행 컨셉으로 하나씩 다'). places.txt(문제 140개) · data.py(검산·길) · map.json(Natural Earth 윤곽) · board.js(지도·상징물) · main.js(놀이) · game.css · page.json · lines.json, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/korea3d/build.py <esbuild> → project/korea/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import data, mk; assert not data.bad, data.bad[:3]
mk.run(H, 'korea', dict(P=[{k: p[k] for k in 'knsxyq'} for p in data.P], E=data.E), [67, 0, 72, 0, 74, 76, 0, 74, 72, 0, 69, 0, 67, 0, 0, 0, 69, 0, 72, 0, 74, 76, 0, 79, 76, 0, 74, 0, 72, 0, 0, 0], '.34')
