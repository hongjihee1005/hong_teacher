#!/usr/bin/env python3
"""6학년 사회 차시 수업. 틀·그리기·점검은 4학년(grade4/social/_build)과 함께 씀. python3 build.py [키…] · check는 점검만. 나온 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요."""
import os, re, sys, importlib.util
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); G4 = os.path.normpath(D + '/../../../grade4/social/_build'); sys.path[:0] = [D, G4]
sp = importlib.util.spec_from_file_location('soc4build', G4 + '/build.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
sys.path.insert(0, D)
FILES = sorted(f[:-3] for f in os.listdir(D) if re.match(r"lessons\d_u", f))
def main(a):          # 파일마다 따로 — 한 파일에 문제가 있어도 나머지는 만듦
    bad = 0
    for f in FILES:
        try: B.main(a, [f], D)
        except (SystemExit, Exception) as e: bad = 1; print('[문제]', f, repr(e)[:300])
    if bad: sys.exit(1)
if __name__ == '__main__': main(sys.argv[1:])
