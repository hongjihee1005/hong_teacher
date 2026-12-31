#!/usr/bin/env python3
"""유튜브 채널 '초등교사 홍지희'(@hongjihee1005)의 공개 영상 정보를 channel.json으로 받기

    python3 _build/youtube/fetch.py

- 새로 올린 영상: 채널 RSS(최근 15편, 올린 날짜 포함) + 채널 '동영상' 페이지(최근 30편쯤)
- 재생목록: 채널 '재생목록' 페이지 → 재생목록마다 그 페이지. 100편이 넘으면 '더 보기' 자료를 이어 받아 끝까지(2026-12-31)
- 재생목록에 넣지 않은 수업 영상: 채널이 올린 긴 영상 전체(UULF…)에서 어느 재생목록에도 없고, 제목이 아래 LESSON 꼴인 것만 → `others`(2026-12-31).
  가족·학생 이름이 든 개인 영상 제목이 공개 저장소에 적히지 않게, LESSON에 맞지 않는 것은 수만 세고 적지 않음. 짧은 영상(Shorts)은 받지 않음
- 모두 누구나 볼 수 있는 공개 페이지만 읽습니다(로그인·API 키 없음).
- 다른 채널의 영상(재생목록에 저장해 둔 것)은 빼고, 이 채널(CHANNEL_ID)이 올린 영상만 싣습니다.
- 받기에 실패하면(인터넷이 막힌 곳 등) 이전 channel.json을 그대로 둡니다 → 빌드는 그 자료로 계속됩니다.
자동: GitHub Actions '유튜브 영상 가져오기'(.github/workflows/youtube.yml)가 하루에 한 번 돌립니다.
"""
import json, os, re, sys, time, urllib.request
import xml.etree.ElementTree as ET

HANDLE = "@hongjihee1005"
CHANNEL_ID = "UC46YYcaAMauFIT7XyDjQNTQ"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "channel.json")
# 재생목록에 없어도 싣는 수업 영상 제목 꼴(이것 말고는 적지 않음)
LESSON = re.compile(r"^(\[초[1-6] (과학|사회|국어|수학) 교과개념\]|\[초등교사 홍지희\]|\[이야기 만드는 선생님\]|\[초등 (한국사|세계|지리)[^\]]*\]"
                    r"|\[3~4학년 (사회 역사|쉬운 한국사|우리 지리)\]|개념\s*차근차근 ?\d|과학\s*(낱말\s*사전|마인드맵)|분수(준비|특별편) ?\d|[1-6]학년 ?(마인드맵 ?)?\d+ ?화?|\d+화 )")
UA = {"User-Agent": "Mozilla/5.0 (hong_teacher site builder)", "Accept-Language": "ko-KR,ko;q=0.9"}


def get(url):
    err = None
    for k in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            return urllib.request.urlopen(req, timeout=40).read().decode("utf-8")
        except Exception as e:
            err = e
            time.sleep(2 + 4 * k)
    raise err


def initial(html):
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", html, re.S)
    return json.loads(m.group(1)) if m else {}


def more(html, token):
    """'더 보기'(다음 100편) 자료 — 유튜브 웹 화면이 아래로 내릴 때 쓰는 것과 같은 공개 주소"""
    k = re.search(r'"INNERTUBE_API_KEY":"([\w-]+)"', html)
    v = re.search(r'"INNERTUBE_CLIENT_VERSION":"([\d.]+)"', html)
    body = json.dumps({"context": {"client": {"clientName": "WEB", "clientVersion": v.group(1) if v else "2.20261201.00.00",
                                              "hl": "ko", "gl": "KR"}}, "continuation": token}).encode()
    url = "https://www.youtube.com/youtubei/v1/browse?prettyPrint=false" + (f"&key={k.group(1)}" if k else "")
    err = None
    for i in range(3):
        try:
            req = urllib.request.Request(url, data=body, headers={**UA, "Content-Type": "application/json"})
            return json.loads(urllib.request.urlopen(req, timeout=40).read().decode("utf-8"))
        except Exception as e:
            err = e
            time.sleep(2 + 4 * i)
    raise err


def tokens(d):
    """다음 묶음 표(차례대로). 한 쪽에 '다음 영상'용과 '아래 칸'용이 함께 있어 모두 따라가 봄"""
    out = []
    for key in ("continuationItemRenderer", "continuationItemViewModel"):
        for c in walk(d, key):
            for q in walk(c, "continuationCommand"):
                t = q.get("token") if isinstance(q, dict) else None
                if t and t not in out:
                    out.append(t)
    return out


def playlist(pid, want=0):
    """재생목록의 이 채널 영상 전부(100편씩 이어 받음). want = 화면에 적힌 수 — 하나도 못 읽으면 다시 받음.
    끝내 못 받으면 예외 → 이전 자료를 그대로 씀(편이 줄어 보이지 않게)"""
    for k in range(4):
        html = get(f"https://www.youtube.com/playlist?list={pid}")
        d = initial(html)
        if not want or lockups(d, "VIDEO"):
            break
        time.sleep(3 + 5 * k)
    else:
        raise RuntimeError(f"재생목록 {pid}: {want}편이라는데 하나도 못 읽음")
    out, seen, used, todo = [], set(), set(), []
    for _ in range(60):
        for v in lockups(d, "VIDEO"):
            if v["id"] not in seen:
                seen.add(v["id"])
                out.append(v)
        todo += [t for t in tokens(d) if t not in used and t not in todo]
        if not todo:
            break
        t = todo.pop(0)
        used.add(t)
        time.sleep(0.4)
        d = more(html, t)
    return out


def walk(o, key):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == key:
                yield v
            yield from walk(v, key)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v, key)


def text(t):
    if isinstance(t, str):
        return t
    if not isinstance(t, dict):
        return ""
    if "simpleText" in t:
        return t["simpleText"]
    if "content" in t:
        return t["content"]
    return "".join(r.get("text", "") for r in t.get("runs", []))


def lockups(d, kind):
    """페이지 자료에서 영상(kind='VIDEO') 또는 재생목록('PLAYLIST') 카드를 차례대로"""
    out, seen = [], set()
    for v in walk(d, "lockupViewModel"):
        if not isinstance(v, dict) or v.get("contentType") != f"LOCKUP_CONTENT_TYPE_{kind}":
            continue
        cid = v.get("contentId")
        if not cid or cid in seen:
            continue
        seen.add(cid)
        owners = {b.get("browseId") for b in walk(v, "browseEndpoint") if isinstance(b, dict) and str(b.get("browseId", "")).startswith("UC")}
        if kind == "VIDEO" and owners and CHANNEL_ID not in owners:
            continue                         # 재생목록에 저장해 둔 다른 채널의 영상은 싣지 않음(2026-11-27)
        md = v.get("metadata", {}).get("lockupMetadataViewModel", {})
        badges = [text(b.get("text")) for b in walk(v, "thumbnailBadgeViewModel") if isinstance(b, dict)]
        out.append({"id": cid, "title": text(md.get("title")).strip(), "badge": next((b for b in badges if b), "")})
    if kind == "VIDEO":                      # 옛 모양의 페이지
        for v in [x for k in ("videoRenderer", "playlistVideoRenderer") for x in walk(d, k)]:
            owners = {b.get("browseId") for b in walk(v, "browseEndpoint") if isinstance(b, dict) and str(b.get("browseId", "")).startswith("UC")}
            if owners and CHANNEL_ID not in owners:
                continue
            if isinstance(v, dict) and v.get("videoId") and v["videoId"] not in seen:
                seen.add(v["videoId"])
                out.append({"id": v["videoId"], "title": text(v.get("title")).strip(), "badge": text(v.get("lengthText"))})
    return out


def rss():
    x = get(f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}")
    ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    root = ET.fromstring(x)
    out = []
    for e in root.findall("a:entry", ns):
        out.append({"id": e.find("yt:videoId", ns).text, "title": e.find("a:title", ns).text.strip(),
                    "date": e.find("a:published", ns).text[:10]})
    return out


def main():
    try:
        latest = rss()
        page = initial(get(f"https://www.youtube.com/{HANDLE}/videos"))
        recent = lockups(page, "VIDEO")
        total = next((m for m in re.findall(r'"content":"동영상 ([\d,]+)개"', json.dumps(page, ensure_ascii=False, separators=(",", ":")))), "")
        pls = []
        for p in lockups(initial(get(f"https://www.youtube.com/{HANDLE}/playlists")), "PLAYLIST"):
            want = int(re.sub(r"[^\d]", "", p["badge"]) or 0)
            vids = playlist(p["id"], want)
            print(f"  {p['title']}: 화면에 적힌 수 {want} · 받은 수 {len(vids)}")
            pls.append({"id": p["id"], "title": p["title"], "count": len(vids), "videos": [{"id": v["id"], "title": v["title"], "len": v["badge"]} for v in vids]})
            time.sleep(0.5)
        inpl = {v["id"] for p in pls for v in p["videos"]}
        rest = [v for v in playlist("UULF" + CHANNEL_ID[2:], 1) if v["id"] not in inpl]
        others = [v for v in rest if LESSON.match(v["title"])]
        print(f"  재생목록에 없는 영상 {len(rest)}편 가운데 수업 영상 {len(others)}편")
    except Exception as e:
        print(f"[알림] 유튜브에서 받지 못함({e.__class__.__name__}: {e}) — 이전 channel.json을 그대로 씁니다.")
        return 0
    if not latest and not recent:
        print("[알림] 영상을 하나도 못 읽음(유튜브 페이지 모양이 바뀌었을 수 있음) — 이전 channel.json을 그대로 씁니다.")
        return 0
    when = {v["id"]: v["date"] for v in latest}
    old = {}
    if os.path.exists(OUT):
        old = json.load(open(OUT, encoding="utf-8"))
    data = {"channel": CHANNEL_ID, "handle": HANDLE, "total": int(total.replace(",", "")) if total else None,
            "latest": latest,
            "recent": [{"id": v["id"], "title": v["title"], "len": v["badge"], "date": when.get(v["id"], "")} for v in recent],
            "playlists": pls,
            "others": [{"id": v["id"], "title": v["title"], "len": v["badge"]} for v in others]}
    same = {k: v for k, v in old.items() if k != "fetched"} == data
    data["fetched"] = old.get("fetched") if same else time.strftime("%Y-%m-%d")
    json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"channel.json: 새 영상 {len(latest)} · 최근 {len(recent)} · 재생목록 {len(pls)}개(영상 {sum(len(p['videos']) for p in pls)}편)"
          + (" — 바뀐 것 없음" if same else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
