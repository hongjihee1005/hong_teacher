"""다 함께 숲 살리기: q.txt 읽기·검산"""
import pathlib, collections
H = pathlib.Path(__file__).resolve().parent; Q = []; bad = []
for n, l in enumerate((H / 'q.txt').read_text(encoding='utf-8').split('\n'), 1):
    l = l.strip()
    if not l or l[0] == '#': continue
    c = l.split('|')
    if len(c) != 6: bad.append((n, '칸 수')); continue
    w = c[4].split(';'); o = [c[3]] + w
    if len(set(o)) != len(o) or not 2 <= len(o) <= 3: bad.append((n, '보기'))
    if len(c[2]) > 56 or max(map(len, o)) > 30 or len(c[5]) > 70: bad.append((n, '길이', len(c[2]), max(map(len, o)), len(c[5])))
    if c[3] in c[2]: bad.append((n, '답이 물음에'))
    Q.append([int(c[0]), int(c[1]), c[2], c[3], w, c[5]])
C = collections.Counter((q[0], q[1]) for q in Q); bad += [(k, C[k]) for k in ((a, b) for a in range(6) for b in (1, 2, 3)) if C[k] != 7]
if __name__ == '__main__': print(len(Q), '문제', '잘못', bad)
