#!/usr/bin/env python3
"""만들기 공방 · 태양계 행성 모형(4학년 2학기 1단원 5~6차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade4/science/make/planet.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
# 이 차시에서 다루지 않는 말(실제 크기·대기·온도 등, 지도서 130·138쪽)
build(D, 'grade4/science/make/planet.html', own=['own.js', 'skin.js'], ban=['반지름은 약', '대기', '질량', '자전', '공전', '수소', '헬륨', '이산화', '지구형', '목성형', '대암점'])
