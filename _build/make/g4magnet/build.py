#!/usr/bin/env python3
"""만들기 공방 · 자석을 이용한 장치(4학년 1학기 1단원 8~9차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade4/science/make/magnet.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade4/science/make/magnet.html', ban=['자기력', '자기장', '인력', '척력', '자화', '전자석', '자성', '자기화', '뉴턴', '마찰', '중력', '밀어내'])
