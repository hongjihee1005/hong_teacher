#!/usr/bin/env python3
"""메뉴 쪽 제목 옆 '▶ 영상 N' 단추 — 유튜브 재생목록·영상을 그 주제의 메뉴 쪽에 연결합니다. (2026-12-20 선생님 요청
'초등교사 홍지희 사이트와 유튜브에 올라가 있는 영상 연결')

    python3 _build/youtube/rooms.py

channel.json(유튜브 가져오기가 매일 새로 받음)에서 아래 RULES의 낱말이 든 영상을 골라, 그 쪽 h1 끝에 첫 화면 '사용법 영상'과
같은 단추(button.hj-vid — 누르면 목록 → 고르면 이 화면에서 재생, 동작은 공통 덮개 theme.js)를 넣습니다.
같은 낱말이 든 영상을 유튜브에 올리면 다음 날 아침 저절로 들어갑니다. 여러 번 돌려도 안전(<!--yt-room--> 사이만 바꿈).
공통 덮개(theme.css·theme.js)가 입혀진 메뉴 쪽에만 넣을 수 있습니다(단추 모양·재생 창이 덮개에 있음).
"""
import html as H, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]

# (쪽, h1 안의 글(이 글 바로 뒤 </h1> 앞에 단추), 제목에 들어 있어야 하는 낱말, 단추 이름(재생 창 머리 '… 사용법 영상'), 차례를 정할 번호 꼴)
RULES = [
    ('special/cube/index.html', '루빅스 큐브 학습관', '큐브', '루빅스 큐브', r'(\d+)\s*마당'),
    ('lesson-tools/index.html', '화면 도구', '화면도구', '화면 도구', r'(\d+)\s*[-:]'),
]


def videos(d):
    seen, out = set(), []
    for v in [v for p in d.get('playlists', []) for v in p.get('videos', [])] + list(d.get('recent', [])) + list(d.get('latest', [])):
        if v['id'] in seen: continue
        seen.add(v['id']); out.append(v)
    return out


def button(data, name):
    return ('<!--yt-room--><button class="hj-vid" type="button" aria-haspopup="dialog" data-v="'
            + H.escape(json.dumps(data, ensure_ascii=False)) + f'" data-n="{H.escape(name)}" title="사용법 영상 {len(data)}개">'
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor"/><path d="m10 9 5 3-5 3z" fill="#fff"/></svg>'
            f'<span class="hj-vw">사용법 </span><span class="hj-vw2">영상 </span><b>{len(data)}</b></button><!--/yt-room-->')


def main():
    d = json.loads((ROOT / '_build/youtube/channel.json').read_text(encoding='utf-8'))
    allv = videos(d)
    bad = False
    for rel, anchor, key, name, order in RULES:
        f = ROOT / rel
        s = f.read_text(encoding='utf-8')
        o = s
        s = re.sub(r'<!--yt-room-->.*?<!--/yt-room-->', '', s, flags=re.S)
        if 'hj-vid' not in s:
            print(f'[문제] {rel}: 공통 덮개(사용법 영상 단추 동작)가 없는 쪽이에요'); bad = True; continue
        got = []
        for v in allv:
            if key.replace(' ', '') in re.sub(r'\s+', '', v['title']):
                m = re.search(order, v['title'])
                got.append((int(m.group(1)) if m else 999, v))
        got.sort(key=lambda x: x[0])
        data = [[v['id'], re.sub(r'^\[초등교사 홍지희\]\s*', '', v['title']).strip(), v.get('len', '')] for _, v in got]
        if data:
            k = s.find(anchor + '</h1>')
            if k < 0:
                print(f'[문제] {rel}: 제목 "{anchor}"을 찾지 못했어요'); bad = True; continue
            k += len(anchor)
            s = s[:k] + button(data, name) + s[k:]
        if s != o:
            f.write_text(s, encoding='utf-8')
        print(f'{rel}: 영상 {len(data)}편')
    return not bad


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
