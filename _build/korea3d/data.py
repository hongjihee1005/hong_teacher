"""우리나라 한 바퀴: places.txt 읽기·검산, 지도 윤곽(map.json)과 길"""
import json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent; P = []; bad = []
for n, l in enumerate((H / 'places.txt').read_text(encoding='utf-8').split('\n'), 1):
    l = l.strip()
    if not l or l[0] == '#': continue
    if l[0] == '@': k, nm, sd, x, y = l[1:].split('|'); P.append(dict(k=k, n=nm, s=sd, x=float(x), y=float(y), q=[])); continue
    c = l.split('|')
    if len(c) != 5: bad.append((n, '칸 수')); continue
    w = c[3].split(';'); o = [c[2]] + w
    if len(set(o)) != len(o) or not 2 <= len(o) <= 3 or c[0] not in '12': bad.append((n, '보기'))
    if len(c[1]) > 62 or max(map(len, o)) > 26 or len(c[4]) > 90: bad.append((n, '길이', len(c[1]), max(map(len, o)), len(c[4])))
    if c[2] in c[1]: bad.append((n, '답이 물음에'))
    P[-1]['q'].append([int(c[0]), c[1], c[2], w, c[4]])
for p in P:
    a = [q[0] for q in p['q']]
    if len(a) != 7 or a.count(1) < 2 or a.count(2) < 3: bad.append((p['k'], a))
K = {p['k']: i for i, p in enumerate(P)}
# 길: 땅길 뒤 숫자 = 사이 칸 수, 배(s)·비행기(a)
E = [[K[a], K[b], int(n), t] for a, b, n, t in (x.split() for x in '''seoul incheon 1 r|seoul suwon 1 r|seoul sokcho 3 r|suwon gangneung 3 r|sokcho gangneung 1 r|suwon sejong 1 r|suwon cheongju 1 r|sejong cheongju 0 r|sejong gongju 1 r|sejong daejeon 1 r|gongju jeonju 1 r|daejeon jeonju 1 r|cheongju andong 2 r|gangneung andong 2 r|daejeon daegu 2 r|jeonju gwangju 1 r|jeonju hapcheon 2 r|gwangju suncheon 1 r|suncheon hapcheon 2 r|hapcheon daegu 1 r|andong daegu 1 r|andong gyeongju 1 r|daegu gyeongju 1 r|gyeongju ulsan 0 r|ulsan busan 1 r|hapcheon busan 2 r|incheon gongju 2 r|gangneung dokdo 2 s|gyeongju dokdo 2 s|suncheon jeju 2 s|gwangju jeju 3 a|busan jeju 3 a'''.split('|'))]
if __name__ == '__main__': print(len(P), '곳', sum(len(p['q']) for p in P), '문제', len(E), '길', '잘못', bad)
