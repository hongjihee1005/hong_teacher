#!/usr/bin/env python3
"""만들기 공방 · 쓰임새에 맞는 물질로 물체 설계(3학년 2학기 1단원 8~9차시, 설계하고 종이 모형으로 나타내기).
   공용 틀 ../common(README.md), 종이 모형 공용 ../common3, 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade3/science/make/matter.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
C3 = '../../common3/'
build(D, 'grade3/science/make/matter.html', own=[C3 + 'paper.js', 'models.js', C3 + 'show3.js', C3 + 'work3.js', C3 + 'flat3.js', C3 + 'scene3.js'], ban=['변인', '전개도', '구조물', '산 접기', '골짜기', '할핀', '사각뿔', '각기둥', '섬유', '밀도', '흡수'])
