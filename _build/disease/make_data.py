#!/usr/bin/env python3
"""법정감염병 코드 판별기 자료 만들기 — 선생님 엑셀(법정감염병_전체코드_판별기.xlsx)의 '원본전체'·'전체코드' 시트 → codes.tsv.gz

    python3 _build/disease/make_data.py 엑셀파일.xlsx      # openpyxl 필요

한 줄 = 코드 \t 등급(1~4, 없으면 빈칸) \t 불완전 코드면 N \t 대표 이름|다른 이름|…  (코드 차례)
두 시트의 이름·등급·완전코드 구분이 어긋나면 멈춤. 코드·이름은 심평원 배포용 상병마스터 그대로.
"""
import sys, gzip, re, pathlib
import openpyxl
HERE = pathlib.Path(__file__).resolve().parent


def main(path):
    w = openpyxl.load_workbook(path, read_only=True)
    names, grade, part = {}, {}, {}
    for r in w['원본전체'].iter_rows(min_row=2, values_only=True):
        c = str(r[0]).strip(); n = re.sub(r'\s+', ' ', str(r[1] or '')).strip()
        L = names.setdefault(c, [])
        if n and n not in L: L.append(n)
        if r[5]:
            assert re.fullmatch('제[1-4]급', r[5]) and grade.get(c, r[5]) == r[5], (c, r[5])
            grade[c] = r[5]
        if r[3] == 'N': part[c] = 1
    n = 0
    for r in w['전체코드'].iter_rows(min_row=2, values_only=True):
        c = str(r[0]); n += 1
        assert re.sub(r'\s+', ' ', r[1]).strip() == names[c][0], (c, r[1], names[c][0])
        assert r[2] == grade.get(c, '미표기'), (c, r[2])
        assert (r[5] == '불완전') == (c in part), (c, r[5])
    assert n == len(names)
    out = []
    for c in sorted(names):
        assert not any(x in t for t in names[c] for x in '\t\n|'), c
        out.append('\t'.join([c, grade.get(c, '')[1:2], 'N' if c in part else '', '|'.join(names[c])]))
    (HERE / 'codes.tsv.gz').write_bytes(gzip.compress('\n'.join(out).encode(), 9, mtime=0))
    print(f'코드 {len(out)}개 · 등급 있는 코드 {len(grade)}개')


main(sys.argv[1])
