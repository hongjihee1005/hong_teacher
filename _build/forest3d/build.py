"""다 함께 숲 살리기 3D(협동 환경 놀이, 1~6학년, 2026-12-25). logic.js(돌보기 여섯 가지의 문제 만들기·판정, 점검 node test.mjs) · play.js(그 놀이판과 화면) · fact.txt(알아 두기 72가지) · data.py(검산) · board.js(숲) · main.js(말판 놀이) · game.css · page.json · lines.json(1·2학년 활동 안내 읽기 포함), 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/forest3d/build.py <esbuild> → project/forest/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import data, mk; assert not data.bad, data.bad[:3]
mk.run(H, 'forest', dict(Q=data.Q), [60, 0, 0, 64, 0, 0, 67, 0, 69, 0, 0, 67, 0, 0, 64, 0, 62, 0, 0, 65, 0, 0, 69, 0, 67, 0, 0, 64, 0, 0, 0, 0], '.38')
