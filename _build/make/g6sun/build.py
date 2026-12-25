#!/usr/bin/env python3
"""만들기 공방 · 태양 고도 측정기(6학년 2학기 1단원 2차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade6/science/make/sun.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade6/science/make/sun.html', own=['own.js'], ban=['남중', '방위각', '위도', '적도', '동지', '춘분', '추분', '절기', '일사량', '복사', '입사', '탄젠트', '삼각비', '기울기', '에너지양', '자전축', '공전', '평행선', '오차'])
