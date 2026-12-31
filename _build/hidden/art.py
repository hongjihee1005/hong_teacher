#!/usr/bin/env python3
"""숨은 그림 찾기 그림·정답 자리 만들기 (2026-12-31)

    python3 _build/hidden/art.py <그림 폴더> <정답 자리 폴더>

- 그림 폴더: <장면>_<hi|lo>.png(봄 소풍은 v3hi.png·v3lo.png)와 icons3.png·icons4.png
- 정답 자리 폴더: marks_<장면>_<hi|lo>.pkl(봄 소풍은 marks3hi.pkl·marks3lo.pkl) = (이름별 점 모음, 조각)
- 만드는 것: break/hidden/art/<장면>_<hi|lo>.webp, <장면>_s.webp(고르기 그림), things.webp(찾을 물건 그림), _build/hidden/data.json
큰 원본은 저장소에 없음(채널 폴더 '숨은그림찾기/', 그리는 코드는 그 작업의 메모 폴더 src/).
"""
import json, pathlib, pickle, sys
import cv2, numpy as np
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parent; OUT = HERE.parents[1] / 'break' / 'hidden' / 'art'
SC = [('spring', '봄 소풍'), ('beach', '여름 바닷가'), ('field', '가을 들판'), ('snow', '겨울 마을'), ('balcony', '식물 베란다'), ('farm', '동물 농장'), ('living', '거실'), ('kitchen', '부엌')]
A3 = ['나비', '연필', '물고기', '빗', '장화', '무당벌레', '돛단배', '토끼', '사다리', '편지봉투', '바나나', '버섯']
A4 = ['나비', '연필', '물고기', '빗', '무당벌레', '돛단배', '사다리', '편지봉투', '바나나', '버섯', '토끼', '우산', '양말', '자', '칫솔', '숟가락', '달팽이', '고래', '오리', '새', '모자', '종', '하트', '당근', '전구', '열쇠', '거북', '고무신', '붓', '양초']
T, C = 180, 6   # 물건 그림 한 칸, 한 줄에 놓는 수

def main(pic, mark):
    pic, mark = pathlib.Path(pic), pathlib.Path(mark); OUT.mkdir(parents=True, exist_ok=True); names, data = [], []
    for k, nm in SC:
        d = dict(k=k, n=nm)
        for lv in ('lo', 'hi'):
            im = Image.open(pic / (f'v3{lv}.png' if k == 'spring' else f'{k}_{lv}.png')).convert('RGB'); assert im.size == (1456, 1088), (k, lv, im.size)
            im.save(OUT / f'{k}_{lv}.webp', quality=86, method=6)
            if lv == 'hi': im.resize((480, 359), 1).save(OUT / f'{k}_s.webp', quality=78, method=6)
            mk, _ = pickle.load(open(mark / (f'marks3{lv}.pkl' if k == 'spring' else f'marks_{k}_{lv}.pkl'), 'rb')); L = []
            for n, P in mk.items():
                (x, y), (w, h), r = cv2.minAreaRect(np.asarray(P, np.float32))
                if n not in names: names.append(n)
                L.append([n] + [round(float(v), 1) for v in (x, y, w, h, r)])
            assert len(L) == dict(lo=8, hi=12)[lv], (k, lv, len(L)); d[lv] = L
        data.append(d)
    i3, i4 = Image.open(pic / 'icons3.png').convert('RGB'), Image.open(pic / 'icons4.png').convert('RGB'); S = Image.new('RGB', (C * T, -(-len(names) // C) * T), 'white')
    for i, n in enumerate(names):
        src, j = (i4, A4.index(n)) if n in A4 else (i3, A3.index(n)); S.paste(src.crop((j % 6 * 240, j // 6 * 240, j % 6 * 240 + 240, j // 6 * 240 + 240)).resize((T, T), 1), (i % C * T, i // C * T))
    S.save(OUT / 'things.webp', quality=88, method=6)
    (HERE / 'data.json').write_text(json.dumps(dict(things=names, tile=T, cols=C, w=S.width, h=S.height, scenes=data), ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(len(names), '가지 물건,', sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB')
if __name__ == '__main__': main(*sys.argv[1:3])
