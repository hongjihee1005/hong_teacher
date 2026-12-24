#!/usr/bin/env python3
"""만들기 공방 · 기체의 성질을 이용한 장치(4학년 2학기 3단원 9~10차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade4/science/make/gas.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade4/science/make/gas.html', water=True, ban=['분자', '입자', '기압', '샤를', '보일 법칙', '밀도', '질량', '진공', '팽창', '수축', '에너지', '수증기', '사이펀'])
