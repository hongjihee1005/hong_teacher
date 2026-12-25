#!/usr/bin/env python3
"""만들기 공방 · 거울이나 렌즈로 만드는 장치(5학년 1학기 2단원 8~9차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade5/science/make/light.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade5/science/make/light.html', water=True, own=['own.js'], ban=['초점', '실상', '허상', '입사', '반사각', '굴절각', '굴절률', '법선', '광선', '광축', '점대칭', '선대칭', '오목'])
