"""실험 준비 길잡이의 화면(2026-12-27) — 카드 모음이 아니라 준비표: 왼쪽 차시와 대표 실험, 가운데 준비물, 오른쪽 안전과 순서.
build.py·tb.py가 다 만든 쪽에 마지막으로 입힘. 글과 인쇄 모양은 바꾸지 않음(skin.css는 화면에서만)."""
import re
from pathlib import Path
CSS = Path(__file__).resolve().parent / 'skin.css'
def card(m):
    h, body = m[1], m[2]; B = {'b': '', 'c': ''}
    def take(x): B['b' if re.match(r'lead|prep|note2', x[2]) else 'c'] += x[0]; return ''
    body = re.sub(r'<(div|details) class="lg-box lg-(\w+)[^>]*>.*?</\1>', take, body, flags=re.S)
    return f'{h}<div class="lg-a">{body}</div><div class="lg-b">{B["b"]}</div><div class="lg-c">{B["c"]}</div></article>'
def skin(s, g):
    s = re.sub(r'(<article class="lg-card"[^>]*>)(.*?)</article>', card, s, flags=re.S)
    r = re.search(r'<section class="lg-sec lg-review">\s*<h2>.*?</h2>(.*?)</section>', s, re.S)
    s = s.replace(r[0], '').replace('<div class="creditbar">', f'<details class="lg-sec lg-review"><summary>이 길잡이를 만든 방법</summary>{r[1]}</details>\n\n<div class="creditbar">', 1)
    s = re.sub(r'<p class="lg-eyebrow">.*?</p>', f'<nav class="lg-nav" aria-label="과학 활동"><a href="index.html">{g}학년 과학</a><a href="explore/index.html">탐구 실험관</a><a href="make/index.html">만들기 공방</a></nav>', s, count=1, flags=re.S)
    return s.replace('</style>', CSS.read_text(encoding='utf-8') + '</style>', 1)
