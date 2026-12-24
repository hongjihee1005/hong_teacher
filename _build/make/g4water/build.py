#!/usr/bin/env python3
"""만들기 공방 · 물을 얻는 장치(4학년 1학기 2단원 8~9차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade4/science/make/water.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade4/science/make/water.html', water=True, ban=['기화', '액화', '이슬점', '포화', '분자', '입자', '농도', '증류', '온도계', '끓는점'])
