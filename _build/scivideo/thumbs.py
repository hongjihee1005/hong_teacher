"""「과학 낱말 사전」 썸네일 만들기 (1280×720 JPG)

    python3 thumbs.py            # 모든 편 → thumbs/<편>.jpg
    python3 thumbs.py w3u24      # 한 편만

시리즈 이름은 SERIES 한 곳만 고치면 모든 썸네일에 들어갑니다.
그림은 영상에 쓴 사진풍 그림(photos/…)을 그대로 씁니다.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "thumbs")
SERIES = "과학 낱말 사전"
W, H = 1280, 720
PANEL = 600                     # 왼쪽 글 칸 너비
# 학년별 바탕·강조색 — sci_theme.py STYLES와 같은 값(이 파일은 manim 없이 돌도록 따로 적음)
THEME = {
    3: dict(bg={1: "#F2F8E6", 2: "#F2F8E6"}, acc="#3C7F36"),   # 3학년 '관찰 공책'(이미 만든 썸네일과 같게 두 학기 모두 1학기 바탕)
    4: dict(bg={1: "#E7F4F2", 2: "#E9F2EC"}, acc="#14707A"),   # 4학년 '탐구 노트'
    5: dict(bg={1: "#F5F1E4", 2: "#F3EEE6"}, acc="#8A5A14"),   # 5학년 '실험 기록장'
    6: dict(bg={1: "#E4EDF7", 2: "#E7ECF5"}, acc="#23508F"),   # 6학년 '연구 설계도'
}


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
INK = (43, 43, 51)
FONT_B = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
FONT_R = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"

# 편: (학기, 단원, 제목 줄들, 썸네일에 보일 낱말, 그림 후보(앞의 것부터 있는 것을 씀), 그림에서 보일 가로 중심 0~1)
EPS = {
    "w3u11": (1, 1, ["힘과", "우리 생활"], ["힘", "무게", "수평", "지레", "빗면"], ["w3u11/seesaw"], 0.5),
    "w3u12": (1, 2, ["동물의", "생활"], ["더듬이", "지느러미", "허물", "물갈퀴"], ["f3ep08/polar_bear"], 0.25),
    "w3u13": (1, 3, ["식물의", "생활"], ["잎맥", "풀과 나무", "공기주머니", "사막 식물"], ["w3u13/water_hyacinth"], 0.5),
    "w3u14": (1, 4, ["생물의", "한살이"], ["알", "애벌레", "번데기", "어른벌레"], ["w3u14/bf_adult"], 0.5),
    "w3u21": (2, 1, ["물체와", "물질"], ["물체", "물질", "고체", "액체", "기체"], ["w3u21/balloons"], 0.5),
    "w3u22": (2, 2, ["지구와", "바다"], ["대기", "밀물", "썰물", "갯벌"], ["w3u22/mudflat"], 0.5),
    "w3u23": (2, 3, ["소리의", "성질"], ["떨림", "세기", "높낮이", "방음재"], ["w3u23/drum"], 0.5),
    "w3u24": (2, 4, ["감염병과", "건강한 생활"], ["감염병", "예방 접종", "손 씻기", "기침 예절"],
              ["w3u24/handwash", "w3u24/vaccine_arm"], 0.5),
    "w4u11": (1, 1, ["자석의", "이용"], ["극", "N극", "S극", "나침반"], ["w4u11/magnet_clips"], 0.8),
    "w4u12": (1, 2, ["물의", "상태 변화"], ["증발", "끓음", "응결", "부피"], ["w4u12/boiling"], 0.5),
    "w4u13": (1, 3, ["땅의", "변화"], ["침식", "퇴적", "화산", "규모"], ["w4u13/volcano"], 0.5),
    "w4u14": (1, 4, ["다양한 생물과", "우리 생활"], ["균류", "원생생물", "세균", "생명 과학"], ["w4u14/mushrooms"], 0.5),
    "w4u22": (2, 2, ["생물과", "환경"], ["생태계", "생산자", "먹이그물", "환경오염"], ["w4u22/forest_eco"], 0.5),
    "w4u23": (2, 3, ["여러 가지", "기체"], ["압력", "산소", "질소", "이산화 탄소"], ["w4u23/helium_balloons"], 0.5),
    "w4u24": (2, 4, ["기후변화와", "우리 생활"], ["기후", "기후변화", "폭염 · 한파", "해수면 상승"], ["w4u24/glacier"], 0.5),
    "w5u11": (1, 1, ["지층과", "화석"], ["지층", "퇴적암", "화석", "화석 산지"], ["w5u11/strata_cliff"], 0.5),
    "w5u12": (1, 2, ["빛의", "성질"], ["빛의 직진", "그림자", "빛의 반사", "빛의 굴절"], ["w5u12/sun_rays"], 0.5),
    "w5u13": (1, 3, ["용해와", "용액"], ["용해", "용매 · 용질", "용액", "용액의 진하기"], ["w5u13/sugar_cube"], 0.5),
    "w5u14": (1, 4, ["우리 몸의", "구조와 기능"], ["소화기관", "순환기관", "호흡기관", "배설기관"], ["w5u14/jump_rope", "w5u14/school_meal"], 0.5),
    "w5u21": (2, 1, ["혼합물의", "분리"], ["혼합물", "체", "거름", "증발"], ["w5u21/sugar_cane"], 0.5),
    "w5u22": (2, 2, ["날씨와", "우리 생활"], ["기상 요소", "이슬", "기압", "바람"], ["w5u22/clouds"], 0.5),
    "w5u23": (2, 3, ["열과", "우리 생활"], ["온도", "전도", "대류", "복사"], ["w5u23/thermos"], 0.5),
    "w5u24": (2, 4, ["자원과", "에너지"], ["자원", "재생 에너지", "지속가능", "대기 전력"], ["w5u24/rooftop_solar"], 0.5),
    "w6u11": (1, 1, ["산과", "염기"], ["지시약", "산성 용액", "염기성 용액", "산성비"], ["w6u11/red_cabbage"], 0.5),
    "w6u12": (1, 2, ["물체의", "운동"], ["운동", "속력", "안전장치", "과속 방지턱"], ["w6u12/speed_bump"], 0.5),
    "w6u13": (1, 3, ["식물의 구조와", "기능"], ["세포", "광합성", "증산 작용", "꽃가루받이"], ["w6u13/bee_flower"], 0.5),
    "w6u14": (1, 4, ["지구의", "운동"], ["자전", "자전축", "공전", "별자리"], ["w6u14/planetarium"], 0.5),
    "w6u21": (2, 1, ["계절의", "변화"], ["태양 고도", "남중", "낮의 길이", "계절의 변화"], ["w6u21/weather_shelter"], 0.5),
    "w6u22": (2, 2, ["물질의", "연소"], ["연소", "발화점", "연소의 조건", "이산화 탄소"], ["w6u22/candle_flame"], 0.5),
    "w6u24": (2, 4, ["과학과", "나의 진로"], ["과학만능주의", "과학적 요소", "진로 목표", "진로 계획"], ["w6u24/smart_farm"], 0.5),
}


def font(path, size):
    return ImageFont.truetype(path, size, index=1)  # 1 = Noto Sans CJK KR


def cover(img, w, h, cx=0.5):
    """비율을 지키며 w×h를 꽉 채우게 자름"""
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    left = min(max(0, round(img.width * cx - w / 2)), img.width - w)
    top = (img.height - h) // 2
    return img.crop((left, top, left + w, top + h))


def fit_size(draw, text, path, start, max_w):
    s = start
    while s > 20 and draw.textlength(text, font=font(path, s)) > max_w:
        s -= 4
    return s


def make(ep):
    sem, unit, title, words, keys, cx = EPS[ep]
    grade = int(ep[1])                      # w4u11 → 4학년
    th = THEME[grade]
    BG, ACC = rgb(th["bg"][sem]), rgb(th["acc"])
    src = next((os.path.join(HERE, "photos", k + ".jpg") for k in keys
                if os.path.exists(os.path.join(HERE, "photos", k + ".jpg"))), None)
    if not src:
        print(f"[건너뜀] {ep}: 그림 없음 {keys}")
        return None
    pw = W - PANEL + 120                    # 그림은 글 칸 밑으로 조금 들어가 부드럽게 이어짐
    photo = cover(Image.open(src).convert("RGB"), pw, H, cx)
    canvas = Image.new("RGB", (W, H), BG)
    canvas.paste(photo, (W - pw, 0))
    # 글 칸 → 그림으로 부드럽게 넘어가는 띠
    fade = Image.new("L", (W, H), 0)
    fd = ImageDraw.Draw(fade)
    for x in range(W):
        if x < PANEL - 40:
            a = 255
        elif x < PANEL + 120:
            a = round(255 * (1 - (x - (PANEL - 40)) / 160))
        else:
            a = 0
        fd.line([(x, 0), (x, H)], fill=a)
    canvas = Image.composite(Image.new("RGB", (W, H), BG), canvas, fade)
    d = ImageDraw.Draw(canvas)

    x0, max_w = 56, PANEL - 90
    # 위: 시리즈 이름 띠
    fs = font(FONT_B, 38)
    tw = d.textlength(SERIES, font=fs)
    d.rounded_rectangle([x0, 52, x0 + tw + 44, 52 + 64], radius=32, fill=ACC)
    d.text((x0 + 22, 52 + 32), SERIES, font=fs, fill="white", anchor="lm")
    # 학년·학기·단원
    d.text((x0 + 4, 150), f"{grade}학년 {sem}학기 · {unit}단원", font=font(FONT_B, 36), fill=ACC, anchor="lm")
    # 단원 제목(크게)
    size = min(fit_size(d, t, FONT_B, 112, max_w) for t in title)
    y = 190
    for t in title:
        d.text((x0, y), t, font=font(FONT_B, size), fill=INK)
        y += round(size * 1.22)
    # 낱말 이름표(두 줄까지)
    fw = font(FONT_B, 34)
    x, y = x0, max(y + 26, 500)
    for w in words:
        wl = d.textlength(w, font=fw) + 40
        if x + wl > PANEL - 20:
            x, y = x0, y + 70
        if y > H - 70:
            break
        d.rounded_rectangle([x, y, x + wl, y + 56], radius=14, fill="white", outline=ACC, width=4)
        d.text((x + wl / 2, y + 28), w, font=fw, fill=INK, anchor="mm")
        x += wl + 14
    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, ep + ".jpg")
    canvas.save(out, quality=90)
    print(f"{ep}: {out} (그림 {os.path.relpath(src, HERE)})")
    return out


if __name__ == "__main__":
    for ep in (sys.argv[1:] or EPS):
        make(ep)
