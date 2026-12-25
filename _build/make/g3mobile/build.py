#!/usr/bin/env python3
"""만들기 공방 · 나를 소개하는 모빌(3학년 1학기 1단원 9~10차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade3/science/make/mobile.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade3/science/make/mobile.html', own=['own.js'], ban=['뉴턴', '질량', '중력', '토크', '돌림힘', '모멘트', '일률', '마찰력', '작용점', '힘점', '무게중심', '무게 중심', '지레', '지렛대', '곱하', '비례', '회전'])
