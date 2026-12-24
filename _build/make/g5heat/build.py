#!/usr/bin/env python3
"""만들기 공방 · 온도를 오랫동안 일정하게 유지하는 장치(5학년 2학기 3단원 10~11차시). 공용 틀은 ../common(README.md), 여기는 내용만.
   python3 build.py [출력 경로] → 그다음 apply_content_theme.py grade5/science/make/heat.html"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '..', 'common')); sys.dont_write_bytecode = True
from make import build
build(D, 'grade5/science/make/heat.html', water=True, own=['own.js'], ban=['열전도', '열평형', '비열', '열량', '입자', '분자', '밀도', '팽창', '진공', '열용량'])
