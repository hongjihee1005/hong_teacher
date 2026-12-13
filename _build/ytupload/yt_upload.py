#!/usr/bin/env python3
"""폴더에 넣은 동영상을 유튜브에 저절로 올리는 프로그램 (초등교사 홍지희)

쓰는 법
  python yt_upload.py            폴더를 계속 지켜보다가 새 영상이 생기면 올림 (창을 닫으면 멈춤)
  python yt_upload.py --once     지금 있는 영상만 올리고 끝냄 (작업 스케줄러용)
  python yt_upload.py --dry-run  실제로 올리지 않고 무엇을 올릴지만 보여 줌
  python yt_upload.py --thumbs     이미 올린 영상에 썸네일만 넣기 (4_thumbs.bat)
  python yt_upload.py --login    구글 로그인만 다시 함

폴더 규칙
  - 지켜보는 폴더에 영상 파일을 넣으면 파일 이름이 제목이 됩니다.
      예) '3학년 12화 · 분수의 크기.mp4' → 제목 '3학년 12화 · 분수의 크기'
  - 같은 이름의 .txt 파일이 있으면 첫 줄은 제목, 나머지는 설명이 됩니다.
  - 같은 이름(끝에 '_썸네일'이 붙어도 됨)의 .jpg/.png 파일이 있으면 미리보기 이미지(썸네일)로 올립니다.
  - 하위 폴더에 넣으면 그 폴더 이름과 같은 재생목록에 넣습니다.
      예) '유튜브올리기/3학년 수학/○○.mp4' → 재생목록 '3학년 수학'
  - 다 올린 영상은 done_folder로 옮기고, 기록은 uploaded.json에 남깁니다.
"""
import argparse
import json
import os
import random
import shutil
import sys
import time
import re
from datetime import datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = HERE / "config.json"
SECRET = HERE / "client_secret.json"
TOKEN = HERE / "token.json"
RECORD = HERE / "uploaded.json"
LOG = HERE / "upload_log.txt"
SCOPES = ["https://www.googleapis.com/auth/youtube"]  # 올리기 + 재생목록 넣기

DEFAULTS = {
    "watch_folder": str(HERE / "올릴영상"),
    "done_folder": "",
    "privacy": "private",
    "made_for_kids": True,
    "category_id": "27",          # 27 = 교육
    "default_description": "",
    "tags": [],
    "playlist_from_subfolder": True,
    "create_missing_playlist": False,
    "check_every_minutes": 5,
    "schedule": False,            # true면 '예약'으로 올림(정한 때에 저절로 공개)
    "schedule_times": ["08:00"],  # 공개할 시각(여럿 쓰면 하루에 여러 편)
    "schedule_every_days": 1,     # 며칠마다
    "schedule_start": "",         # 첫 공개 날짜 'YYYY-MM-DD', 비우면 다음 빈 시각부터
    "extensions": [".mp4", ".mov", ".m4v", ".avi", ".mkv", ".wmv", ".webm"],
}


class QuotaExceeded(Exception):
    pass


def log(msg):
    line = f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {msg}"
    print(line, flush=True)
    try:
        with open(LOG, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except OSError:
        pass


def load_config():
    cfg = dict(DEFAULTS)
    if CONFIG.exists():
        cfg.update(json.loads(CONFIG.read_text(encoding="utf-8")))
    else:
        log("config.json이 없어 기본 설정으로 실행합니다(config.example.json을 복사해 고치세요).")
    if cfg["privacy"] not in ("private", "unlisted", "public"):
        sys.exit("config.json의 privacy는 private · unlisted · public 중 하나여야 합니다.")
    return cfg


def load_record():
    if RECORD.exists():
        return json.loads(RECORD.read_text(encoding="utf-8"))
    return {}


def save_record(rec):
    tmp = RECORD.with_suffix(".tmp")
    tmp.write_text(json.dumps(rec, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(RECORD)


def file_key(p: Path):
    st = p.stat()
    return f"{p.name}|{st.st_size}"


# ---------- 올릴 영상 찾기 ----------

def find_videos(cfg, rec):
    root = Path(cfg["watch_folder"])
    if not root.exists():
        root.mkdir(parents=True, exist_ok=True)
        log(f"지켜볼 폴더를 만들었습니다: {root}")
    done = Path(cfg["done_folder"]).resolve() if cfg["done_folder"] else None
    exts = {e.lower() for e in cfg["extensions"]}
    out = []
    for p in sorted(root.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in exts:
            continue
        if done and done in p.resolve().parents:
            continue
        if p.name.startswith(("~", ".")):
            continue
        if file_key(p) in rec:
            continue
        out.append(p)
    return out


def finished_writing(p: Path, wait=5):
    """복사·인코딩 중인 파일은 건너뜀: 몇 초 사이 크기가 그대로면 다 된 것으로 봄."""
    try:
        a = p.stat().st_size
        time.sleep(wait)
        b = p.stat().st_size
        if a != b or a == 0:
            return False
        with open(p, "rb"):
            pass
        return True
    except OSError:
        return False


THUMB_TAILS = ("", "_썸네일", " 썸네일", "-썸네일", "_thumbnail", "_thumb")
IMG_EXTS = (".jpg", ".jpeg", ".png")


def find_thumb(folder: Path, stem: str):
    """영상과 같은 이름(또는 끝에 '_썸네일'이 붙은 이름)의 그림을 찾음."""
    for tail in THUMB_TAILS:
        for ext in IMG_EXTS:
            f = folder / f"{stem}{tail}{ext}"
            if f.exists():
                return f
    return None


def meta_for(p: Path, cfg):
    title = p.stem.replace("_", " ").strip()
    desc = cfg["default_description"]
    when = None
    txt = p.with_suffix(".txt")
    if txt.exists():
        lines = txt.read_text(encoding="utf-8-sig").splitlines()
        keep = []
        for ln in lines:
            m = re.match(r"\s*예약\s*[:：]\s*(\d{4}-\d{1,2}-\d{1,2})\s+(\d{1,2}):(\d{2})", ln)
            if m:
                y, mo, d = map(int, m.group(1).split("-"))
                when = datetime(y, mo, d, int(m.group(2)), int(m.group(3)))
            else:
                keep.append(ln)
        lines = keep
        if lines and lines[0].strip():
            title = lines[0].strip()
        rest = "\n".join(lines[1:]).strip()
        if rest:
            desc = rest
    title = title.replace("<", "").replace(">", "")[:100]  # 유튜브 제목은 100자까지, < > 금지
    thumb = find_thumb(p.parent, p.stem)
    playlist = None
    root = Path(cfg["watch_folder"]).resolve()
    if cfg["playlist_from_subfolder"] and p.resolve().parent != root:
        playlist = p.parent.name
    return title, desc[:5000], thumb, playlist, when


def next_slot(rec, cfg, now=None):
    """예약 시각 고르기: 이미 예약한 시각은 건너뛰고 다음 빈 시각."""
    now = now or datetime.now()
    taken = {r.get("publish") for r in rec.values() if r.get("publish")}
    times = []
    for t in cfg["schedule_times"] or ["08:00"]:
        h, m = str(t).strip().split(":")
        times.append((int(h), int(m)))
    times.sort()
    every = max(1, int(cfg["schedule_every_days"] or 1))
    day = now.date()
    if cfg["schedule_start"]:
        day = datetime.strptime(cfg["schedule_start"], "%Y-%m-%d").date()
    for _ in range(3650):
        for h, m in times:
            dt = datetime(day.year, day.month, day.day, h, m)
            if dt > now + timedelta(minutes=30) and dt.isoformat(timespec="minutes") not in taken:
                return dt
        day += timedelta(days=every)
    raise ValueError("예약할 시각을 찾지 못했습니다.")


def publish_iso(dt):
    """컴퓨터 시간대(한국이면 +09:00)를 붙인 시각."""
    return dt.astimezone().isoformat(timespec="seconds")


# ---------- 유튜브 ----------

def youtube_client(force_login=False):
    try:
        from google.auth.transport.requests import Request
        from google.oauth2.credentials import Credentials
        from google_auth_oauthlib.flow import InstalledAppFlow
        from googleapiclient.discovery import build
    except ImportError:
        sys.exit("필요한 프로그램이 없습니다. 먼저 '1_install.bat'을 실행하세요.\n"
                 "(또는: pip install -r requirements.txt)")
    creds = None
    if TOKEN.exists() and not force_login:
        creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES)
    if creds and creds.expired and creds.refresh_token:
        try:
            creds.refresh(Request())
        except Exception:
            creds = None
    if not creds or not creds.valid:
        if not SECRET.exists():
            sys.exit(f"client_secret.json이 없습니다. 안내서(README.md) 1단계대로 받아 {HERE}에 넣으세요.")
        flow = InstalledAppFlow.from_client_secrets_file(str(SECRET), SCOPES)
        log("브라우저가 열리면 유튜브 채널 계정으로 로그인하고 허용을 누르세요.")
        creds = flow.run_local_server(port=0, prompt="consent")
        TOKEN.write_text(creds.to_json(), encoding="utf-8")
    return build("youtube", "v3", credentials=creds, cache_discovery=False)


def is_quota(err):
    try:
        from googleapiclient.errors import HttpError
    except ImportError:
        return False
    if isinstance(err, HttpError) and err.resp.status == 403:
        s = str(err)
        return "quotaExceeded" in s or "uploadLimitExceeded" in s or "dailyLimitExceeded" in s
    return False


def upload(yt, p, title, desc, cfg, when=None):
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload
    body = {
        "snippet": {
            "title": title,
            "description": desc,
            "tags": cfg["tags"],
            "categoryId": str(cfg["category_id"]),
        },
        "status": {
            "privacyStatus": cfg["privacy"],
            "selfDeclaredMadeForKids": bool(cfg["made_for_kids"]),
        },
    }
    if when:  # 예약은 비공개로 올리고 publishAt에 저절로 공개됨
        body["status"]["privacyStatus"] = "private"
        body["status"]["publishAt"] = publish_iso(when)
    media = MediaFileUpload(str(p), chunksize=8 * 1024 * 1024, resumable=True)
    req = yt.videos().insert(part="snippet,status", body=body, media_body=media)
    resp, tries, last = None, 0, -1
    while resp is None:
        try:
            status, resp = req.next_chunk()
            if status:
                pct = int(status.progress() * 100)
                if pct // 10 != last // 10:
                    log(f"   올리는 중 {pct}%")
                    last = pct
        except HttpError as e:
            if is_quota(e):
                raise QuotaExceeded() from e
            if e.resp.status in (500, 502, 503, 504) and tries < 8:
                tries += 1
                time.sleep(min(2 ** tries + random.random(), 120))
                continue
            raise
        except (OSError, ConnectionError) as e:  # 인터넷이 잠깐 끊김
            if tries < 8:
                tries += 1
                log(f"   연결이 끊겨 다시 시도합니다({tries}/8): {e}")
                time.sleep(min(2 ** tries + random.random(), 120))
                continue
            raise
    return resp["id"]


_playlists = None


def playlist_id(yt, name, cfg):
    global _playlists
    if _playlists is None:
        _playlists = {}
        tok = None
        while True:
            r = yt.playlists().list(part="snippet", mine=True, maxResults=50, pageToken=tok).execute()
            for it in r.get("items", []):
                _playlists.setdefault(it["snippet"]["title"].strip(), it["id"])
            tok = r.get("nextPageToken")
            if not tok:
                break
    if name in _playlists:
        return _playlists[name]
    if not cfg["create_missing_playlist"]:
        log(f"   재생목록 '{name}'이(가) 채널에 없어 넣지 않았습니다(create_missing_playlist를 true로 하면 새로 만듦).")
        return None
    r = yt.playlists().insert(part="snippet,status", body={
        "snippet": {"title": name},
        "status": {"privacyStatus": cfg["privacy"]},
    }).execute()
    _playlists[name] = r["id"]
    log(f"   재생목록 '{name}'을(를) 새로 만들었습니다.")
    return r["id"]


def after_upload(yt, vid, thumb, playlist, cfg):
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload
    if thumb:
        try:
            yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(str(thumb))).execute()
            log(f"   미리보기 이미지를 넣었습니다: {thumb.name}")
        except HttpError as e:
            if is_quota(e):
                raise QuotaExceeded() from e
            log(f"   미리보기 이미지는 넣지 못했습니다(채널 인증이 필요할 수 있음): {e.reason if hasattr(e, 'reason') else e}")
    if playlist:
        try:
            pid = playlist_id(yt, playlist, cfg)
            if pid:
                yt.playlistItems().insert(part="snippet", body={"snippet": {
                    "playlistId": pid,
                    "resourceId": {"kind": "youtube#video", "videoId": vid},
                }}).execute()
                log(f"   재생목록 '{playlist}'에 넣었습니다.")
        except HttpError as e:
            if is_quota(e):
                raise QuotaExceeded() from e
            log(f"   재생목록에 넣지 못했습니다: {e}")


def move_done(p, thumb, cfg):
    if not cfg["done_folder"]:
        return
    root = Path(cfg["watch_folder"]).resolve()
    rel = p.resolve().parent.relative_to(root)
    dest = Path(cfg["done_folder"]) / rel
    dest.mkdir(parents=True, exist_ok=True)
    for f in [p, p.with_suffix(".txt"), thumb]:
        if f and f.exists():
            target = dest / f.name
            if target.exists():
                target = dest / f"{f.stem}_{datetime.now():%H%M%S}{f.suffix}"
            shutil.move(str(f), str(target))


def add_thumbs(cfg, dry=False):
    """이미 올린 영상(uploaded.json에 적힌 것)에 썸네일만 넣기."""
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload
    rec = load_record()
    root = Path(cfg["watch_folder"]).resolve()
    done = Path(cfg["done_folder"]) if cfg["done_folder"] else None
    yt, n, miss = None, 0, []
    for key, r in rec.items():
        if r.get("thumb"):
            continue
        orig = Path(r["file"])
        folders = [orig.parent]
        if done:
            try:
                folders.append(done / orig.resolve().parent.relative_to(root))
            except ValueError:
                folders.append(done)
        thumb = None
        for f in folders:
            thumb = find_thumb(f, orig.stem)
            if thumb:
                break
        if not thumb:
            miss.append(orig.stem)
            continue
        if dry:
            log(f" · {r['title']} ← {thumb.name}")
            continue
        if yt is None:
            yt = youtube_client()
        try:
            yt.thumbnails().set(videoId=r["id"], media_body=MediaFileUpload(str(thumb))).execute()
        except HttpError as e:
            if is_quota(e):
                raise QuotaExceeded() from e
            log(f" ✗ {r['title']}: 썸네일을 넣지 못했습니다 — {e}")
            continue
        r["thumb"] = thumb.name
        save_record(rec)
        log(f" ✓ {r['title']} ← {thumb.name}")
        if done and root in thumb.resolve().parents and done.resolve() not in thumb.resolve().parents:
            dest = done / thumb.resolve().parent.relative_to(root)
            dest.mkdir(parents=True, exist_ok=True)
            if not (dest / thumb.name).exists():
                shutil.move(str(thumb), str(dest / thumb.name))
        n += 1
    log(f"썸네일 {n}개를 넣었습니다." + (f" 그림을 못 찾은 영상 {len(miss)}개: " + ", ".join(miss[:10]) if miss else ""))


# ---------- 한 바퀴 ----------

def run_once(cfg, dry=False, yt=None):
    rec = load_record()
    vids = find_videos(cfg, rec)
    if not vids:
        return yt, 0
    log(f"올릴 영상 {len(vids)}개를 찾았습니다.")
    n = 0
    for p in vids:
        title, desc, thumb, playlist, when = meta_for(p, cfg)
        if when and when <= datetime.now() + timedelta(minutes=30):
            log(f" · {p.name}: .txt의 예약 시각 {when:%Y-%m-%d %H:%M}이 이미 지났거나 너무 가까워 예약하지 않습니다.")
            when = None
            if cfg["schedule"]:
                when = next_slot(rec, cfg)
        elif not when and cfg["schedule"]:
            when = next_slot(rec, cfg)
        if dry:
            if when:  # 미리 보기에서도 다음 영상이 같은 시각을 받지 않게
                rec[f"dry|{p}"] = {"publish": when.isoformat(timespec="minutes")}
            log(f" · {p.name} → 제목 '{title}'"
                + (f", 재생목록 '{playlist}'" if playlist else "")
                + (f", 미리보기 {thumb.name}" if thumb else "")
                + (f", 예약 공개 {when:%Y-%m-%d %H:%M}" if when else f", 공개 범위 {cfg['privacy']}"))
            continue
        if not finished_writing(p):
            log(f" · {p.name}: 아직 복사·저장 중이라 다음에 올립니다.")
            continue
        if yt is None:
            yt = youtube_client()
        key = file_key(p)
        log(f" ▶ {p.name} 올리기 시작 (제목: {title}"
            + (f", 예약 {when:%m월 %d일 %H:%M} 공개)" if when else ")"))
        vid = upload(yt, p, title, desc, cfg, when)
        rec[key] = {"id": vid, "title": title, "file": str(p), "at": datetime.now().isoformat(timespec="seconds")}
        if when:
            rec[key]["publish"] = when.isoformat(timespec="minutes")
        save_record(rec)  # 올린 즉시 적어 두어야 두 번 올리지 않음
        log(f"   다 올렸습니다: https://youtu.be/{vid}")
        after_upload(yt, vid, thumb, playlist, cfg)
        move_done(p, thumb, cfg)
        n += 1
    return yt, n


def main():
    ap = argparse.ArgumentParser(description="폴더의 동영상을 유튜브에 저절로 올립니다.")
    ap.add_argument("--once", action="store_true", help="한 번만 확인하고 끝냄")
    ap.add_argument("--dry-run", action="store_true", help="실제로 올리지 않고 목록만 보여 줌")
    ap.add_argument("--thumbs", action="store_true", help="이미 올린 영상에 썸네일만 넣기")
    ap.add_argument("--login", action="store_true", help="구글 로그인을 다시 함")
    a = ap.parse_args()
    cfg = load_config()
    if a.login:
        youtube_client(force_login=True)
        log("로그인을 마쳤습니다.")
        return
    if a.thumbs:
        try:
            add_thumbs(cfg, dry=a.dry_run)
        except QuotaExceeded:
            log("오늘 할당량을 다 썼습니다. 내일(한국 오후 4~5시 뒤) 다시 실행하면 남은 것만 넣습니다.")
        return
    log(f"지켜보는 폴더: {cfg['watch_folder']}  (공개 범위: {cfg['privacy']})")
    yt = None
    while True:
        try:
            yt, _ = run_once(cfg, dry=a.dry_run, yt=yt)
        except QuotaExceeded:
            log("오늘 올릴 수 있는 양(할당량)을 다 썼습니다. 할당량은 미국 태평양 시간 자정(한국 오후 4~5시)에 다시 채워집니다.")
            if a.once or a.dry_run:
                sys.exit(2)
            time.sleep(60 * 60)
            continue
        except KeyboardInterrupt:
            log("멈췄습니다.")
            return
        except Exception as e:  # 한 번의 오류로 프로그램 전체가 멈추지 않게
            log(f"오류: {e}")
            if a.once or a.dry_run:
                sys.exit(1)
        if a.once or a.dry_run:
            return
        try:
            time.sleep(max(1, float(cfg["check_every_minutes"])) * 60)
        except KeyboardInterrupt:
            log("멈췄습니다.")
            return


if __name__ == "__main__":
    main()
