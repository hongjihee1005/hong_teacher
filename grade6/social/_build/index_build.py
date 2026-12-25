#!/usr/bin/env python3
"""6학년 사회 학기 목록(../semN/index.html). 4학년 것을 함께 씀."""
import sys, importlib.util
sys.dont_write_bytecode = True
import build as S
sys.modules['build'] = S.B
sp = importlib.util.spec_from_file_location('soc4index', S.G4 + '/index_build.py'); I = importlib.util.module_from_spec(sp); sp.loader.exec_module(I)
UNITS = {1: [('2', '민주주의와 시민 참여')], 2: [('2', '시장경제와 국가 간 거래')]}
if __name__ == '__main__':
    for x in UNITS: I.main(x, 6, UNITS, S.FILES)
