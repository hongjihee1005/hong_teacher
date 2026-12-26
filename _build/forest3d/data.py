"""다 함께 숲 살리기: fact.txt('알아 두기' 72가지) 읽기·검산. 문제는 logic.js가 할 때마다 새로 만듦(점검 test.mjs)"""
import pathlib, collections
H = pathlib.Path(__file__).resolve().parent; Q = []; bad = []
for n, l in enumerate((H / 'fact.txt').read_text(encoding='utf-8').split('\n'), 1):
    l = l.strip()
    if not l or l[0] == '#': continue
    c = l.split('|')
    if len(c) != 3: bad.append((n, '칸 수')); continue
    if len(c[2]) > 60 or c[2][-1] != '.': bad.append((n, '글', len(c[2])))
    Q.append([int(c[0]), int(c[1]), c[2]])
C = collections.Counter((q[0], q[1]) for q in Q); bad += [(k, C[k]) for k in ((a, b) for a in range(6) for b in (1, 2, 3)) if C[k] != 4]
if len({q[2] for q in Q}) != len(Q): bad.append('겹침')
if __name__ == '__main__': print(len(Q), '가지', '잘못', bad)
