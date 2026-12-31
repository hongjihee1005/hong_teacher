"""유튜브 채널 자료(_build/youtube/channel.json)를 읽는 공통 도구 — 영상 메뉴 빌드가 함께 씀(2026-12-31).

재생목록 + 재생목록에 없는 수업 영상(others) + 최근 영상을 한 줄로 모아 같은 영상(id)은 한 번만 냅니다.
"""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[1] / 'youtube/channel.json'


def data():
    return json.loads(F.read_text(encoding='utf-8')) if F.exists() else {}


def videos(d):
    seen, out = set(), []
    for v in [v for p in d.get('playlists', []) for v in p.get('videos', [])] + d.get('others', []) + d.get('recent', []) + d.get('latest', []):
        if v['id'] not in seen:
            seen.add(v['id']); out.append(v)
    return out


def url(v):
    return 'https://youtu.be/' + v['id']
