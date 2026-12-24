#!/usr/bin/env python3
"""만들기 공방 · 지구의 운동 체험 장치(6학년 1학기 4단원 8~9차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade6/science/make/earth.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade6/science/make/earth.html', own=['own.js'], ban=['황도', '적경', '적위', '남중', '고도', '천구', '방위각', '경도', '입사', '기울기', '반사각', '관성', '중력', '증거', '광년'])
