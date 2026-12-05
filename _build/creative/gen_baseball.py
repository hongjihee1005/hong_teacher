#!/usr/bin/env python3
"""창의수학게임 › 숫자 야구 문제 만들기 (2026-12-05)

    python3 gen_baseball.py          # data/baseball.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_baseball.py check    # 다시 만들어 저장된 것과 같은지, 숨은 수 조건·겹침·판정 함수 확인

문제: {n: 자릿수, z: 0을 쓸 수 있는지(1/0), a: 숨은 수(글)}
  쉬움 1~9 서로 다른 두 자리 · 보통 1~9 서로 다른 세 자리 · 도전 0~9 서로 다른 네 자리(맨 앞 0 아님), 단계마다 20문제.
  이 게임은 어느 수든 어려움이 같으므로 씨앗 순서 그대로 둡니다.
판정: 스트라이크 = 같은 자리에 같은 숫자, 볼 = 숨은 수에 있지만 자리가 다른 숫자(화면 games/baseball.js의 judge와 같은 규칙).
"""
import json, random, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

LEVELS = {'easy': (2, 0), 'normal': (3, 0), 'hard': (4, 1)}   # (자릿수, 0 쓰기)

def judge(a, g):
    s = sum(1 for x, y in zip(a, g) if x == y)
    b = sum(1 for y in g if y in a) - s
    return s, b

def gen():
    rng = random.Random(20261205); data = {}
    for lv, (n, z) in LEVELS.items():
        digs = '0123456789' if z else '123456789'; out, seen = [], set()
        while len(out) < 20:
            a = ''.join(rng.sample(digs, n))
            if a[0] == '0' or a in seen: continue
            seen.add(a); out.append({'n': n, 'z': z, 'a': a})
        data[lv] = out
    return data

def check(data):
    bad = []
    for lv, (n, z) in LEVELS.items():
        ps = data.get(lv, [])
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        if len({p['a'] for p in ps}) != len(ps): bad.append(f'{lv}: 겹치는 숨은 수')
        for i, p in enumerate(ps, 1):
            a = p['a']
            if p['n'] != n or p['z'] != z or len(a) != n: bad.append(f'{lv} {i}: 자릿수')
            if len(set(a)) != n: bad.append(f'{lv} {i}: 같은 숫자가 있음')
            if a[0] == '0': bad.append(f'{lv} {i}: 맨 앞이 0')
            if not z and '0' in a: bad.append(f'{lv} {i}: 0이 들어감')
            if not a.isdigit(): bad.append(f'{lv} {i}: 숫자가 아님')
    tests = [('123', '123', (3, 0)), ('123', '312', (0, 3)), ('123', '456', (0, 0)), ('123', '135', (1, 1)),
             ('1234', '4321', (0, 4)), ('1023', '1032', (2, 2)), ('5807', '5870', (2, 2)), ('47', '74', (0, 2)), ('47', '48', (1, 0))]
    for a, g, r in tests:
        if judge(a, g) != r: bad.append(f'판정 함수: {a} / {g} → {judge(a, g)} (기대 {r})')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'baseball.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/baseball.json이 생성기와 다름 — python3 gen_baseball.py로 다시 만드세요')
        print('\n'.join(bad) or '숫자 야구 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('숫자 야구', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
