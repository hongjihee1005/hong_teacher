"""「수학 원리 돋보기」 시리즈 공통 스타일

색·글꼴·자막·오프닝·멈춤 화면·마무리 화면을 모든 화가 같이 씁니다.
화마다 EpisodeScene을 물려받아 construct()만 쓰면 됩니다.

    class Ep02(EpisodeScene):
        EP_NO = 2
        EP_TITLE = "…"
        def construct(self):
            self.opening()
            self.section("문제")
            self.say("자막 문장", "나레이션 문장(없으면 자막과 같음)")
            ...
            self.closing("핵심 정리 한 줄", next_preview="")

say()가 부른 시각을 모아 두었다가, 렌더링이 끝나면 화 폴더에
narration.txt(시간 표시 나레이션 원고)와 timeline.json(장면 확인용)을 씁니다.
"""
import json
import os
import re

import manimpango
import numpy as np
from manim import (
    BOLD, DL, DOWN, DR, LEFT, ORIGIN, RIGHT, UL, UP, UR,
    PI, TAU, ValueTracker, always_redraw,
    AnimationGroup, Arc, Circle, ImageMobject, Create, FadeIn, FadeOut, Line, MarkupText,
    Rectangle, RoundedRectangle, Scene, Text, Transform, VGroup, Write,
    linear, rate_functions,
)

# ── 글꼴 ─────────────────────────────────────────────────────────
# fonts/ 폴더의 글꼴을 이 프로그램 안에서만 등록하므로 컴퓨터에 따로 설치하지 않아도 됩니다.
#   고운돋움(Gowun Dodum) — 도장방(도장 만들기) 본문 글꼴, 영상의 모든 글자
FONT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
for _f in ("GowunDodum-Regular.ttf",):
    if os.path.exists(os.path.join(FONT_DIR, _f)):
        manimpango.register_font(os.path.join(FONT_DIR, _f))

# 컴퓨터에 있는 것 중 앞에서부터 고름
FONT_CANDIDATES = [
    "Gowun Dodum",         # fonts/ 폴더(도장방 글꼴)
    "Noto Sans KR",        # 구글 글꼴에서 받은 Noto Sans KR
    "Noto Sans CJK KR",    # 리눅스 fonts-noto-cjk
    "NanumGothic", "나눔고딕",
    "Malgun Gothic", "맑은 고딕",  # 윈도 기본
    "Apple SD Gothic Neo",         # 맥 기본
]


def pick_font():
    have = set(manimpango.list_fonts())
    for f in FONT_CANDIDATES:
        if f in have:
            return f
    raise RuntimeError(
        "한글 글꼴을 찾지 못했습니다. Noto Sans KR을 설치하세요: "
        "https://fonts.google.com/noto/specimen/Noto+Sans+KR"
    )


FONT = pick_font()

# ── 색 (배경 + 글자 + 세 가지 강조색) ─────────────────────────────────
BG = "#FFF9EE"          # 밝은 크림색 배경
INK = "#2B2B33"         # 글자
SOFT = "#8A8378"        # 흐린 글자·선
PAPER = "#FFFFFF"       # 자막 띠
PLATE = "#EFE8DB"       # 접시(묶음) 바탕

BLUE = "#2F6FD6"        # 십 모형 · 십의 자리
BLUE_DARK = "#1C4A9C"
ORANGE = "#F08A1C"      # 일 모형 · 일의 자리
ORANGE_DARK = "#B25E08"
GREEN = "#2E9E5B"       # 답·확인

# ── 학년·학기마다 다른 바탕색 (선생님 요청 2026-10-16) ──────────────────
#   (학년, 학기): (바탕색, 왼쪽 위 구역 이름표 색). 3학년은 이미 만든 크림색 그대로.
#   숫자·모형 색(주황·파랑·초록)은 모든 학년이 같아야 해서 바탕만 바꿈.
THEMES = {
    (1, 1): ("#FFF3E6", "#A2522A"),                              # 1-1 복숭아 · 적갈 (2026-12-01)
    (1, 2): ("#EAF4FB", "#1E5D86"),                              # 1-2 물빛 · 청
    (2, 1): ("#F1F8E6", "#46681A"),                              # 2-1 연두 · 올리브
    (2, 2): ("#F3EEFB", "#5B3C8C"),                              # 2-2 라벤더 · 보라
    (3, 1): ("#FFF9EE", INK), (3, 2): ("#FFF9EE", INK),          # 크림
    (4, 1): ("#EDF7F0", "#1F5E46"),                              # 민트 · 짙은 초록
    (4, 2): ("#EDF3FB", "#24427A"),                              # 하늘 · 남색
    (5, 1): ("#F4F0FA", "#4B3577"),                              # 연보라 · 보라
    (5, 2): ("#FDF1EA", "#8A3B1E"),                              # 살구 · 밤색
    (6, 1): ("#FBF6E1", "#6B5310"),                              # 연노랑 · 올리브
    (6, 2): ("#F7EEF1", "#7A2E4A"),                              # 연분홍 · 자주
    ("F", 1): ("#EAF6F6", "#1D5C63"),                            # 분수 특별편: 연청록 · 짙은 청록
    ("P", 1): ("#F1F7E9", "#3D6B2A"),                            # 분수 준비: 연한 연두 · 짙은 초록
    ("N", 1): ("#F8F2E6", "#7A5A1E"),                            # 자연수 이야기: 모래색 · 갈색
    ("D", 1): ("#EEF0FA", "#3B4A8C"),                            # 나눗셈 차근차근: 연한 남보라 · 남색
    ("C", 1): ("#FFF6DC", "#2C5D8F"),                            # 개념 차근차근: 버터색 · 짙은 파랑
}


def b(s):
    """파란색(십) 글자 — MarkupText 안에서 씀"""
    return f'<span foreground="{BLUE}">{s}</span>'


def o(s):
    """주황색(일) 글자"""
    return f'<span foreground="{ORANGE}">{s}</span>'


def g(s):
    """초록색(답) 글자"""
    return f'<span foreground="{GREEN}">{s}</span>'


# 분수를 가로선(세로 쌓기)으로: 장면 파일에서 series_style.FRAC_STACK = True 로 켜면
# M·T 글자 속 '3/4', '□/12' 같은 분수를 위 분자 · 가로선 · 아래 분모로 그림 (2026-12-03 선생님 요청)
FRAC_STACK = False
FRAC_RE = re.compile(r"(?<![0-9A-Za-z□?])([0-9]+|□|\?)/([0-9]+|□|\?)(?![0-9A-Za-z□?])")
_TAG_RE = re.compile(r"<[^>]+>")


PAREN_FRAC_RE = re.compile(r"\(([^()]+)\) ?/ ?(?:\(([^()]+)\)|([0-9]+)(?![0-9A-Za-z]))")


def _stack_frac(n, d, size, color, markup=False):
    fs = size * 0.9
    if markup:
        top = MarkupText(f'<span weight="bold">{n}</span>', font=FONT, font_size=fs, color=color)
        bot = MarkupText(f'<span weight="bold">{d}</span>', font=FONT, font_size=fs, color=color)
    else:
        top = Text(n, font=FONT, font_size=fs, color=color, weight=BOLD)
        bot = Text(d, font=FONT, font_size=fs, color=color, weight=BOLD)
    w = max(top.width, bot.width) + fs / 300
    ln = Line([-w / 2, 0, 0], [w / 2, 0, 0], color=color, stroke_width=max(2.5, fs / 16))
    top.next_to(ln, UP, buff=fs / 900)
    bot.next_to(ln, DOWN, buff=fs / 900)
    return VGroup(top, ln, bot)


def _frac_line(line, size, color, maker):
    """한 줄을 글 조각과 분수로 나눠 가로로 붙임. 조각마다 열린 <span>을 다시 열고 닫아 짝을 맞춤."""
    parts, opened = [], []
    state = {"start": [], "buf": ""}
    pf = []

    def _ph(m):
        pf.append((m.group(1), m.group(2) or m.group(3)))
        return f"\ue000{len(pf) - 1}\ue001"
    line = PAREN_FRAC_RE.sub(_ph, line)

    def flush():
        buf = state["buf"]
        if _TAG_RE.sub("", buf).strip():
            parts.append(("t", "".join(state["start"]) + buf + "</span>" * len(opened)))
        state["buf"], state["start"] = "", list(opened)

    for tk in re.split(r"(<[^>]+>)", line):
        if not tk:
            continue
        if tk.startswith("</"):
            state["buf"] += tk
            if opened:
                opened.pop()
            continue
        if tk.startswith("<"):
            state["buf"] += tk
            opened.append(tk)
            continue
        i = 0
        for m in re.finditer("\ue000(\\d+)\ue001|" + FRAC_RE.pattern, tk):
            state["buf"] += tk[i:m.start()]
            flush()
            col = color
            for o in reversed(opened):
                c = re.search(r'(?:foreground|color)="([^"]+)"', o)
                if c:
                    col = c.group(1)
                    break
            if m.group(1) is not None:
                parts.append(("p", *pf[int(m.group(1))], col))
            else:
                parts.append(("f", m.group(2), m.group(3), col))
            i = m.end()
        state["buf"] += tk[i:]
    flush()
    mobs = [maker(p[1]) if p[0] == "t" else _stack_frac(p[1], p[2], size, p[3], markup=p[0] == "p") for p in parts]
    return VGroup(*mobs).arrange(RIGHT, buff=size / 260)


def _frac_text(markup, size, color, bold, markup_mode):
    def maker(mk):
        if markup_mode:
            if bold:
                mk = f'<span weight="bold">{mk}</span>'
            return MarkupText(mk, font=FONT, font_size=size, color=color)
        return Text(mk, font=FONT, font_size=size, color=color, weight=BOLD if bold else "NORMAL")
    lines = [_frac_line(ln, size, color, maker) if (FRAC_RE.search(_TAG_RE.sub("", ln)) or PAREN_FRAC_RE.search(ln)) else maker(ln)
             for ln in markup.split("\n") if _TAG_RE.sub("", ln).strip()]
    g = VGroup(*lines).arrange(DOWN, buff=size / 160, aligned_edge=LEFT)
    if g.width > 13.2:
        g.scale_to_fit_width(13.2)
    return g


def T(s, size=48, color=INK, bold=True):
    if FRAC_STACK and FRAC_RE.search(s):
        return _frac_text(s, size, color, bold, False)
    return Text(s, font=FONT, font_size=size, color=color,
                weight=BOLD if bold else "NORMAL")


def M(markup, size=48, color=INK, bold=True):
    """색을 섞은 글자: M(f"{b('십 모형')} 4개") """
    if FRAC_STACK and (FRAC_RE.search(_TAG_RE.sub("", markup)) or PAREN_FRAC_RE.search(markup)):
        return _frac_text(markup, size, color, bold, True)
    # MarkupText는 weight 값을 따르지 않아 굵기를 글 안에 적음
    if bold:
        markup = f'<span weight="bold">{markup}</span>'
    t = MarkupText(markup, font=FONT, font_size=size, color=color)
    if t.width > 13.2:      # 화면 밖으로 넘치지 않게
        t.scale_to_fit_width(13.2)
    return t


def plain(markup):
    return re.sub(r"<[^>]+>", "", markup).replace("\n", " ")


READ_RATE = 6.0     # 나레이션 읽는 빠르기(1초에 글자 수, 띄어쓰기 뺌) — 어린이용으로 느긋하게


VOICE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "voice_cache")


def voice_key(narr):
    import hashlib
    return hashlib.sha1(re.sub(r"\s+", " ", narr).strip().encode("utf-8")).hexdigest()[:16]


def voice_len(narr):
    """'선희' 나레이션(voice.py가 만든 voice_cache/키.mp3)이 있으면 그 길이(초), 없으면 0"""
    p = os.path.join(VOICE_DIR, voice_key(narr) + ".len")
    try:
        return float(open(p).read())
    except Exception:
        return 0.0


def read_time(narr):
    return max(len(re.sub(r"\s", "", narr)) / READ_RATE + 0.4, voice_len(narr) + 0.45 if voice_len(narr) else 0.0)


# 글자 크기 (1920×1080 기준, 교실 뒷자리에서 보이게)
SUB_SIZE = 46       # 자막
BIG = 120           # 큰 숫자·식
MID = 64            # 설명 글
SMALL = 44          # 이름표

LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "logo.png")
LOGO_H = 0.95   # 오른쪽 위 로고 높이(화면 높이 8 기준, 1080p에서 약 128픽셀)

SUB_Y = -3.28       # 자막 띠 가운데 높이
SUB_H = 1.12


def fmt(t):
    m, s = divmod(int(round(t)), 60)
    return f"{m:02d}:{s:02d}"


class EpisodeScene(Scene):
    EP_NO = 0
    GRADE = None   # 4학년부터 4 → 화면에 "4학년 1화"
    SEM = None     # 학기(1·2) — 바탕색을 고름(THEMES)
    EP_TITLE = ""
    SERIES = "수학 원리 돋보기"
    LABEL = ""     # 특별편: "분수 특별편 {}화" → 화면에 그대로

    # ── 준비 ──
    def setup(self):
        self.bg, self.chip_color = THEMES.get((self.GRADE or 3, self.SEM or 1), (BG, INK))
        self.camera.background_color = self.bg
        self._sub = None
        self._chip = None
        self._log = []          # (시각, 구역, 자막, 나레이션)
        self._section = ""
        self._need_until = 0.0  # 앞 나레이션을 다 읽을 때까지
        # 오른쪽 위 고정 로고 「초등교사 홍지희」(처음부터 끝까지, 멈춤 화면 덮개보다 위)
        self._mark = ImageMobject(LOGO).set_height(LOGO_H).to_corner(UR, buff=0.18)
        self._mark.set_z_index(100)
        self.add(self._mark)

    def settle(self):
        """앞 자막의 나레이션을 다 읽을 시간이 지났는지 확인하고, 모자라면 기다림"""
        left = self._need_until - self.now()
        if left > 0.05:
            self.wait(left)

    def now(self):
        return self.renderer.time

    # ── 왼쪽 위 구역 이름표 ──
    def section(self, name):
        self._section = name
        chip_txt = T(name, 34, PAPER)
        box = RoundedRectangle(corner_radius=0.22, width=chip_txt.width + 0.6,
                               height=chip_txt.height + 0.36,
                               fill_color=self.chip_color, fill_opacity=1, stroke_width=0)
        chip = VGroup(box, chip_txt).to_corner(UL, buff=0.32)
        chip_txt.move_to(box)
        if self._chip is None:
            self.play(FadeIn(chip, shift=RIGHT * 0.3), run_time=0.5)
        else:
            self.play(FadeOut(self._chip, shift=LEFT * 0.3), FadeIn(chip, shift=RIGHT * 0.3), run_time=0.6)
        self._chip = chip

    def hide_chip(self):
        if self._chip is not None:
            self.play(FadeOut(self._chip), run_time=0.4)
            self._chip = None

    # ── 자막 ──
    def make_sub(self, markup):
        txt = M(markup, SUB_SIZE)
        if txt.width > 12.9:
            txt.scale_to_fit_width(12.9)
        if txt.height > SUB_H - 0.12:
            txt.scale_to_fit_height(SUB_H - 0.12)
        band = RoundedRectangle(corner_radius=0.25, width=13.7, height=SUB_H,
                                fill_color=PAPER, fill_opacity=0.96,
                                stroke_color=SOFT, stroke_width=2)
        band.move_to([0, SUB_Y, 0])
        txt.move_to(band)
        return VGroup(band, txt)

    def say(self, markup, narration=None, wait=0.0):
        """자막을 바꾸고(0.4초) 시각을 기록. wait만큼 더 기다림.
        앞 자막의 나레이션을 읽을 시간이 모자라면 먼저 기다림(Vrew 더빙이 들어갈 자리)."""
        self.settle()
        narr = narration if narration is not None else plain(markup)
        self._log.append((self.now(), self._section, plain(markup), narr))
        self._need_until = self.now() + read_time(narr)
        new = self.make_sub(markup)
        if self._sub is None:
            self.play(FadeIn(new, shift=UP * 0.15), run_time=0.4)
        else:
            old = self._sub
            self.play(FadeOut(old[1]), FadeIn(new[1]), Transform(old[0], new[0]),
                      run_time=0.4)
            self.remove(old[0])
            self.add(new[0], new[1])
        self._sub = new
        if wait:
            self.wait(wait)

    def clear_sub(self):
        if self._sub is not None:
            self.play(FadeOut(self._sub), run_time=0.3)
            self._sub = None

    # ── 돋보기 그림 ──
    @staticmethod
    def magnifier(r=0.9):
        ring = Circle(radius=r, stroke_color=ORANGE, stroke_width=16)
        glass = Circle(radius=r, fill_color=PAPER, fill_opacity=0.9, stroke_width=0)
        shine = Arc(radius=r * 0.65, start_angle=1.9, angle=0.9,
                    stroke_color=BLUE, stroke_width=10)
        handle = Line(ORIGIN, RIGHT * r * 1.1, stroke_color=INK, stroke_width=26)
        handle.rotate(-0.8, about_point=ORIGIN)
        handle.shift(ring.point_at_angle(-0.8))
        return VGroup(glass, ring, shine, handle)

    # ── 오프닝 (5초) ──
    def ep_label(self):
        if self.LABEL:
            return self.LABEL.format(self.EP_NO)
        return f"{self.GRADE}학년 {self.EP_NO}화" if self.GRADE else f"{self.EP_NO}화"

    def opening(self):
        t0 = self.now()
        self._section = "오프닝"
        mag = self.magnifier(0.95).move_to([-4.6, 1.15, 0])
        series = T(f"「{self.SERIES}」", 86).next_to(mag, RIGHT, buff=0.5)
        VGroup(mag, series).move_to([0, 1.3, 0])
        ep = M(f"{o(self.ep_label())}  {self.EP_TITLE}", 62)
        if ep.width > 13:
            ep.scale_to_fit_width(13)
        ep.move_to([0, -0.9, 0])
        # 가로줄: 제목·화 이름보다 넉넉히 길게(화면 거의 끝까지) — 잘린 느낌이 들지 않게 (2026-11-25 선생님 요청)
        half = min(6.7, max(6.3, VGroup(mag, series).width / 2 + 0.8, ep.width / 2 + 0.5))
        bar = Line(LEFT * half, RIGHT * half, stroke_color=BLUE, stroke_width=8).move_to([0, 0.05, 0])
        self._log.append((t0, "오프닝", f"「{self.SERIES}」 {self.ep_label()}: {self.EP_TITLE}",
                          f"수학 원리 돋보기, {self.ep_label()}. {self.EP_TITLE}"))
        self.play(FadeIn(mag, scale=0.6), run_time=0.8)
        self.play(Write(series), Create(bar, run_time=0.8), run_time=1.2)
        self.play(FadeIn(ep, shift=UP * 0.3), run_time=0.8)
        op_narr = f"수학 원리 돋보기, {self.ep_label()}. {self.EP_TITLE}"
        self.wait(max(0.0, max(5.0, voice_len(op_narr) + 0.5) - 0.6 - (self.now() - t0)))
        self.play(FadeOut(VGroup(mag, series, ep, bar)), run_time=0.6)

    # ── 생각해 보세요 멈춤 화면 ──
    def pause_screen(self, seconds=5, msg="잠시 멈추고 이야기해 보세요"):
        self.settle()
        self._log.append((self.now(), self._section, msg,
                          "잠시 멈추고, 옆 친구와 이야기해 보세요."))
        cover = Rectangle(width=16, height=9, fill_color=self.bg, fill_opacity=0.93, stroke_width=0)
        icon = VGroup(
            RoundedRectangle(corner_radius=0.12, width=0.42, height=1.5, fill_color=GREEN, fill_opacity=1, stroke_width=0),
            RoundedRectangle(corner_radius=0.12, width=0.42, height=1.5, fill_color=GREEN, fill_opacity=1, stroke_width=0),
        ).arrange(RIGHT, buff=0.4)
        ring = Circle(radius=1.25, stroke_color=GREEN, stroke_width=10)
        icon.move_to(ring)
        top = T("생각해 보세요", 80, GREEN)
        text = T(msg, 64)
        grp = VGroup(top, VGroup(ring, icon), text).arrange(DOWN, buff=0.5).move_to([0, 0.15, 0])
        c = ring.get_center()
        # 남은 비율(1 → 0): 주황 호가 초록 원 위에서 12시 방향부터 시계 반대 방향으로 줄어듦
        left = ValueTracker(1.0)
        timer = always_redraw(lambda: Arc(
            radius=1.25, start_angle=PI / 2, angle=max(TAU * left.get_value(), 1e-3),
            arc_center=c, stroke_color=ORANGE, stroke_width=12))
        num_pos = ring.get_right() + RIGHT * 0.75

        def count_text():
            n = max(1, int(np.ceil(left.get_value() * seconds - 1e-6)))
            return T(str(n), 64, GREEN).move_to(num_pos)
        num = always_redraw(count_text)
        fade = 0.4
        self.play(FadeIn(cover), FadeIn(grp, scale=0.9), run_time=fade)
        self.add(timer, num)
        self.play(left.animate.set_value(0.0), run_time=seconds - 2 * fade, rate_func=linear)
        timer.clear_updaters(); num.clear_updaters()
        self.play(FadeOut(VGroup(cover, grp, num, timer)), run_time=fade)

    # ── 마무리 (10초) ──
    def closing(self, summary_markup, next_preview=""):
        self.settle()
        t0 = self.now()
        self._section = "마무리"
        self.clear_sub()
        head = T("오늘의 핵심", 64, GREEN)
        body = M(summary_markup, 58)
        if body.width > 12.4:
            body.scale_to_fit_width(12.4)
        card = RoundedRectangle(corner_radius=0.35, width=13.2, height=body.height + 1.3,
                                fill_color=PAPER, fill_opacity=1, stroke_color=GREEN, stroke_width=6)
        body.move_to(card)
        box = VGroup(card, body)
        VGroup(head, box).arrange(DOWN, buff=0.45).move_to([0, 1.1, 0])
        nxt_txt = next_preview if next_preview else "                "
        nxt = M(f"{o('다음 화 예고')}   {nxt_txt}", 46)
        if nxt.width > 12.4:
            nxt.scale_to_fit_width(12.4)
        nxt.move_to([0, -2.1, 0])
        mag = self.magnifier(0.32)
        series = T(f"「{self.SERIES}」 {self.ep_label()}", 34, SOFT)
        logo_l = VGroup(mag, series).arrange(RIGHT, buff=0.3).to_corner(DL, buff=0.45)
        logo = logo_l
        sum_narr = plain(summary_markup)
        nxt_narr = f"다음 화에서는 {next_preview}"
        t_next = t0 + max(4.5, voice_len(sum_narr) + 0.4)
        t_end = max(10.0, (t_next - t0) + (voice_len(nxt_narr) + 0.5 if next_preview else 0.0) + 0.8)
        self._log.append((t0, "마무리", sum_narr, sum_narr))
        if next_preview:
            self._log.append((t_next, "마무리", f"다음 화 예고: {next_preview}", nxt_narr))
        self.play(FadeIn(head, shift=DOWN * 0.2), FadeIn(logo), run_time=0.6)
        self.play(FadeIn(box, scale=0.95), run_time=0.9)
        self.wait(max(0.1, (t_next - 0.6) - self.now()))
        self.play(FadeIn(nxt, shift=UP * 0.2), run_time=0.6)
        self.wait(max(0.0, t_end - 0.8 - (self.now() - t0)))
        self.play(FadeOut(VGroup(head, box, nxt, logo)), run_time=0.8)

    # ── 렌더링이 끝나면 나레이션 원고 쓰기 ──
    def tear_down(self):
        out_dir = getattr(self, "OUT_DIR", None)
        if not out_dir:
            return
        end = self.now()
        log = sorted(self._log, key=lambda x: x[0])
        lines = [
            f"「{self.SERIES}」 {self.ep_label()} — {self.EP_TITLE}",
            f"전체 길이 {fmt(end)}  (시간은 영상 기준 [시작 ~ 끝], Vrew에서 자막 줄마다 나레이션을 넣을 때 참고)",
            "",
        ]
        cur = None
        timeline = []
        for i, (t, sec, sub, narr) in enumerate(log):
            t_end = log[i + 1][0] if i + 1 < len(log) else end
            if sec != cur:
                lines.append(f"■ {sec}")
                cur = sec
            lines.append(f"[{fmt(t)} ~ {fmt(t_end)}] {narr}")
            lines.append(f"            (자막: {sub})")
            timeline.append({"t": round(t, 2), "end": round(t_end, 2), "section": sec, "sub": sub})
        lines.append("")
        with open(os.path.join(out_dir, "narration.txt"), "w", encoding="utf-8") as f:
            f.write("\n".join(lines))
        with open(os.path.join(out_dir, "timeline.json"), "w", encoding="utf-8") as f:
            json.dump(timeline, f, ensure_ascii=False, indent=1)
