#!/usr/bin/env python3
"""5학년 사회 차시 수업. 틀·그리기·점검은 4학년(grade4/social/_build)과 함께 씀. python3 build.py [키…] · check는 점검만. 나온 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요."""
import os, sys, importlib.util
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); G4 = os.path.normpath(D + '/../../../grade4/social/_build'); sys.path[:0] = [D, G4]
sp = importlib.util.spec_from_file_location('soc4build', G4 + '/build.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
sys.path.insert(0, D)
FILES = [f for f in ('lessons2_u1a', 'lessons2_u1b', 'lessons2_u1c', 'lessons2_u2a', 'lessons2_u2b') if os.path.exists(f'{D}/{f}.py')]          # 단원마다 주제별로 파일을 나눔
def main(a): B.main(a, FILES, D)
if __name__ == '__main__': main(sys.argv[1:])
