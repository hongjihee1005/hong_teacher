#!/usr/bin/env python3
"""3학년 사회 차시 수업(교과서 버전). 틀·그리기·점검은 4학년(grade4/social/_build)과 함께 씀. python3 build.py [키…] · check는 점검만.
여기 원본이 있는 차시의 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요. 원본이 없는 차시는 예전 HTML이 원본입니다."""
import os, sys, importlib.util
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); G4 = os.path.normpath(D + '/../../../grade4/social/_build'); sys.path[:0] = [D, G4]
sp = importlib.util.spec_from_file_location('soc4build', G4 + '/build.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
sys.path.insert(0, D)
FILES = ['lessons2_u1n']
def main(a): B.main(a, FILES, D)
if __name__ == '__main__': main(sys.argv[1:])
