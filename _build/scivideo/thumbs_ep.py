"""「과학 원리 돋보기」·「과학 마인드맵」·「처음 배우는 과학」 썸네일 (1280×720 JPG)

    python3 thumbs_ep.py              # 모든 편 → thumbs/<폴더>.jpg
    python3 thumbs_ep.py s3ep01 s6mm02

모양은 「과학 낱말 사전」 썸네일(thumbs.py)과 같습니다: 왼쪽 글 칸(시리즈 이름 띠 · 학년 학기 단원 화 · 제목 ·
단원 이름표), 오른쪽 그림. 그림은 그 편 완성 영상에서 저절로 고른 장면입니다 — 자막 줄마다 한 장면을 뽑아
색이 있는 그림이 가장 많은 장면을 고르고, 위 이름표·아래 자막 상자를 빼고 그림 부분만 잘라 씁니다.
장면을 직접 정하려면 PICK에 '폴더': 초(영상 시각)를 적습니다. 그림 파일을 쓰려면 PHOTO에 '폴더': 'photos/…jpg'.
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw

from thumbs import THEME, INK, FONT_B, W, H, PANEL, font, fit_size, rgb, HERE, OUT
import episodes as E

PICK = {}       # '폴더': 영상 초
PHOTO = {}      # '폴더': 그림 파일(HERE 기준)
SKIP = ("오프닝", "마무리", "오늘의 핵심", "퀴즈", "새 낱말", "확인해요", "생각 바로잡기")


def info(folder):
    """(시리즈, 학년, 학기, 단원, 화 번호 글, 제목, 이름표)"""
    if folder.startswith("f3ep"):
        code, title = next((c, t) for c, f, a, t in E.EPISODES if f == "s3ep" + folder[4:])
        series = "처음 배우는 과학"
    else:
        code, title = next((c, t) for c, f, a, t in E.EPISODES if f == folder)
        series = "과학 마인드맵" if folder[2:4] == "mm" else "과학 원리 돋보기"
    g, sem, unit = int(code[0]), int(code[2]), int(code[4])
    uname = E.UNITS[code[:5]]
    if series == "과학 마인드맵":
        return series, g, sem, unit, "", uname, "단원 한눈에 정리"
    n = int(folder[4:])
    return series, g, sem, unit, f" · {n}화", title, f"{unit}단원 {uname}"


def frame(video, t, scale=None):
    with tempfile.NamedTemporaryFile(suffix=".png") as f:
        vf = ["-vf", f"scale={scale}:-1"] if scale else []
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", video, "-frames:v", "1", *vf, f.name],
                       check=True, stdin=subprocess.DEVNULL)
        return Image.open(f.name).convert("RGB").copy()


Y0, Y1 = 0.145, 0.78          # 그림 부분(위 이름표 아래 ~ 자막 상자 위)


def mask(img):
    """배경(옅은 공책 바탕)과 다르고 색이 있는 곳"""
    a = np.asarray(img).astype(int)
    h = a.shape[0]
    a = a[int(h * Y0):int(h * Y1)]
    mx, mn = a.max(2), a.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    return (sat > 0.32) & (mx > 60)


def best_time(folder, video):
    tl = json.load(open(os.path.join(HERE, folder, "timeline.json"), encoding="utf-8"))
    tl = [x for x in tl if "멈추고" not in x["sub"] and not x["sub"].rstrip().endswith("?")] or tl
    cands = [x for x in tl if not any(x["section"].startswith(s) for s in SKIP)] or tl
    if folder[2:4] == "mm":       # 마인드맵: 다 그린 지도(뒤쪽 장면)
        cands = [x for x in tl if x["section"] in ("완성",)] or tl[-3:-1] or tl
    best = None
    for x in cands:
        t = x["t"] + 0.6 * (x["end"] - x["t"])
        m = mask(frame(video, t, 480))
        sc = m.mean()
        h, w = m.shape
        if m[:, int(w * .33):int(w * .67)].sum() > 0.7 * max(m.sum(), 1):   # 가운데만 색 → 멈춤 화면
            sc = 0
        if best is None or sc > best[0]:
            best = (sc, t)
    return best[1]


def picture(folder):
    if folder in PHOTO:
        return Image.open(os.path.join(HERE, PHOTO[folder])).convert("RGB"), None
    video = os.path.join(HERE, folder, f"{folder}_final_voice.mp4")
    t = PICK.get(folder) or best_time(folder, video)
    img = frame(video, t)
    fw, fh = img.size
    m = mask(img)
    ys, xs = np.nonzero(m)
    top = int(fh * Y0)
    if len(xs) < 50:
        x0, x1, y0, y1 = 0, fw, top, int(fh * Y1)
    else:
        x0, x1 = np.percentile(xs, [0.5, 99.5]); y0, y1 = np.percentile(ys, [0.5, 99.5])
        y0, y1 = y0 + top, y1 + top
    # 그림 둘레에 여유를 두고 800:720 비율 상자로
    pw, ph = W - PANEL, H
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    bw, bh = (x1 - x0) * 1.08 + 30, (y1 - y0) * 1.08 + 30
    bw, bh = max(bw, bh * pw / ph), max(bh, bw * ph / pw)
    bw, bh = max(bw, 420), max(bh, 420 * ph / pw)
    box = [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2]
    bgc = tuple(int(v) for v in np.median(np.asarray(img)[int(fh * .3):int(fh * .7), :40].reshape(-1, 3), 0))
    # 자막 상자·위 이름표가 들어오지 않게 그 바깥은 바탕색으로 덮은 뒤 자름
    clean = img.copy()
    d = ImageDraw.Draw(clean)
    d.rectangle([0, int(fh * Y1), fw, fh], fill=bgc)
    d.rectangle([0, 0, fw, top], fill=bgc)
    canvas = Image.new("RGB", (round(bw), round(bh)), bgc)
    canvas.paste(clean, (round(-box[0]), round(-box[1])))
    return canvas.resize((pw, ph), Image.LANCZOS), t


def wrap(d, text, f, max_w, lines=3):
    words, out, cur = text.split(" "), [], ""
    for w in words:
        nxt = (cur + " " + w).strip()
        if d.textlength(nxt, font=f) <= max_w or not cur:
            cur = nxt
        else:
            out.append(cur); cur = w
    out.append(cur)
    return out if len(out) <= lines else None


def make(folder):
    series, g, sem, unit, nth, title, chip = info(folder)
    ACC, BG = rgb(THEME[g]["acc"]), rgb(THEME[g]["bg"][sem])
    pic, t = picture(folder)
    pw = W - PANEL
    canvas = Image.new("RGB", (W, H), BG)
    canvas.paste(pic, (W - pw, 0))
    fade = Image.new("L", (W, H), 0)
    fd = ImageDraw.Draw(fade)
    for x in range(W):
        a = 255 if x < PANEL else round(255 * (1 - (x - PANEL) / 50)) if x < PANEL + 50 else 0
        fd.line([(x, 0), (x, H)], fill=a)
    canvas = Image.composite(Image.new("RGB", (W, H), BG), canvas, fade)
    d = ImageDraw.Draw(canvas)
    x0, max_w = 56, PANEL - 100
    fs = font(FONT_B, 38)
    tw = d.textlength(series, font=fs)
    d.rounded_rectangle([x0, 52, x0 + tw + 44, 52 + 64], radius=32, fill=ACC)
    d.text((x0 + 22, 52 + 32), series, font=fs, fill="white", anchor="lm")
    d.text((x0 + 4, 150), f"{g}학년 {sem}학기 · {unit}단원{nth}", font=font(FONT_B, 36), fill=ACC, anchor="lm")
    # 제목: 가장 큰 글자로 세 줄 안에
    title = title.replace("·", " · ").replace("  ", " ")
    for size in range(88, 40, -4):
        lines = wrap(d, title, font(FONT_B, size), max_w)
        if lines and 190 + len(lines) * size * 1.22 <= 560:
            break
    y = 190
    for ln in lines:
        d.text((x0, y), ln, font=font(FONT_B, size), fill=INK)
        y += round(size * 1.22)
    fw_ = font(FONT_B, 34)
    wl = min(d.textlength(chip, font=fw_) + 40, PANEL - 20 - x0)
    y = max(y + 26, 560)
    d.rounded_rectangle([x0, y, x0 + wl, y + 56], radius=14, fill="white", outline=ACC, width=4)
    d.text((x0 + wl / 2, y + 28), chip, font=fw_, fill=INK, anchor="mm")
    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, folder + ".jpg")
    canvas.save(out, quality=90)
    print(f"{folder}: {out}" + (f" (장면 {t:.1f}초)" if t else ""), flush=True)


def all_folders():
    fs = [f for c, f, a, t in E.EPISODES]
    fs += sorted(x for x in os.listdir(HERE) if x.startswith("f3ep"))
    return fs


if __name__ == "__main__":
    for f in (sys.argv[1:] or all_folders()):
        make(f)
