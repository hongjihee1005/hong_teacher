#!/usr/bin/env python3
"""5학년 사회 학기 목록(../semN/index.html). 4학년 것을 함께 씀."""
import sys, importlib.util
sys.dont_write_bytecode = True
import build as S
sys.modules['build'] = S.B
sp = importlib.util.spec_from_file_location('soc4index', S.G4 + '/index_build.py'); I = importlib.util.module_from_spec(sp); sp.loader.exec_module(I)
UNITS = {2: [('1', '유적과 유물로 살펴본 옛 사람들의 생활'), ('2', '달라지는 시대, 변화하는 생활 모습')]}
if __name__ == '__main__':
    for x in UNITS: I.main(x, 5, UNITS, S.FILES)
