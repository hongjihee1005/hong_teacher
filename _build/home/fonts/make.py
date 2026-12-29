#!/usr/bin/env python3
"""학교마다 다른 제목 글자체 — 첫 화면에 쓰는 글자만 남김(모두 SIL OFL 1.1, 원본 _build/play3d/fonts). 이름이나 과목을 더하면 T에 넣고 다시: python3 _build/home/fonts/make.py"""
import pathlib
from fontTools import subset
H = pathlib.Path(__file__).resolve().parent; SRC = H.parents[1] / 'play3d/fonts'
F = dict(a='bf', b='ha-8', c='ls-b', d='ob', e='dg', f='ys')   # 베이글팻원 · 함렡 · LINE Seed · 오빗 · 동글 · 연성
T = '0123456789 학년교실기초학습교육프로그램교실도구쉬는시간국어수학사회과학색블록벽돌국제미래숲속나무한옥학교날마다업무오늘의산책초등홍지희사자료실별탐구실험관만들기공방준비길잡이방탈출3D체험관교육프로그램화면도구초등사회활동역사유튜브영상저작권안내분수개념계절·행사함께읽을책선생님컴퓨터온라인배움터차근시리즈받아쓰맞춤법우리지역고르'
for k, n in F.items():
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'ccmp']; f = subset.load_font(str(SRC / f'{n}.woff2'), o); s = subset.Subsetter(o); s.populate(text=T); s.subset(f); f['head'].modified = 3800000000; f.recalcTimestamp = False
    subset.save_font(f, str(H / f'{k}.woff2'), o); (H.parents[2] / f'img/home/f-{k}.woff2').write_bytes((H / f'{k}.woff2').read_bytes()); print(k, n, (H / f'{k}.woff2').stat().st_size)
