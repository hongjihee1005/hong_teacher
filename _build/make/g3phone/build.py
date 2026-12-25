#!/usr/bin/env python3
"""만들기 공방 · 실 전화기(3학년 2학기 3단원, 소리의 전달과 함께). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade3/science/make/phone.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade3/science/make/phone.html', ban=['진동', '파동', '진폭', '매질', '주파수', '진공', '데시벨', '헤르츠', '파장', '에너지', '원리', '송신', '수신'])
