"""「과학 낱말 사전」 6학년 2학기 1단원 — 계절의 변화
(낱말 8개: 태양 고도, 태양 고도 측정기, 남중, 태양의 남중 고도, 기온, 낮의 길이, 태양 에너지양, 계절의 변화)

바탕: grade6/science/sem2/u1-1 ~ u1-6.html (원본 grade6/science/_build_tb/src2/u1-*.html)
  태양 고도·태양 고도 측정기(u1-1 '태양이 지표면과 이루는 각', 수수깡과 실로 만든 측정기 ①②③, 막대기 길이와 태양 고도),
  남중·태양의 남중 고도·기온(u1-2 '하루 중 태양 고도가 가장 높을 때 태양이 남중했다고 하며, 이때 태양은 정남쪽에 있어요',
  기온은 그늘진 곳의 높이 1.5 m 정도, 9:30~15:30 측정 예시 자료, 가장 높은 시각 12:30·14:30),
  낮의 길이(u1-3 서울 2024년 매월 21일 표, 계절별 태양이 지나는 길), 태양 에너지양(u1-4 손전등 실험, '같은 빛, 다른 넓이'),
  계절의 변화(u1-5 지구본 모형실험, 자전축이 기울어진 채 공전, 남반구).
실제 그림: photos/w6u21/ (WANT.md)
미리보기: MEDIA=media_p/w6u21 ./render.sh w6u21 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u21
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, ORIGIN, Create, FadeIn, FadeOut, Indicate, Flash, VGroup, ReplacementTransform,
                   Rectangle, RoundedRectangle, Line, DashedLine, Dot, Circle, Polygon, Arc)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s6u21 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def b_(s):
    return f'<span foreground="{K.WINTER}">{s}</span>'


WORDS = ["태양 고도", "태양 고도 측정기", "남중", "태양의 남중 고도", "기온", "낮의 길이", "태양 에너지양", "계절의 변화"]
XS = ['9:30', '', '11:30', '', '13:30', '', '15:30']
ALT = [34.5, 43.5, 49.7, 51.7, 48.3, 42.2, 32.8]
SHD = [14.5, 10.5, 8.5, 7.9, 8.9, 11.0, 15.5]
TMP = [21.1, 23.0, 24.8, 26.1, 26.8, 27.0, 26.9]
MON = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2]
NALT = [52.47, 64.27, 72.42, 75.52, 72.44, 64.23, 52.58, 41.29, 32.22, 29.00, 32.30, 41.48]
DAYM = [(12, 10), (13, 23), (14, 21), (14, 45), (14, 22), (13, 24), (12, 12), (11, 1), (9, 59), (9, 33), (10, 0), (11, 2)]
DAY = [h + m / 60 for h, m in DAYM]


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


def thermometer(h=2.2):
    tube = RoundedRectangle(corner_radius=0.12, width=0.26, height=h, fill_color=PAPER, fill_opacity=1, stroke_color=INK, stroke_width=3)
    bulb = Circle(radius=0.22, fill_color=RED, fill_opacity=1, stroke_color=INK, stroke_width=3).move_to(tube.get_bottom() + DOWN * 0.08)
    liq = Rectangle(width=0.1, height=h * 0.6, fill_color=RED, fill_opacity=1, stroke_width=0)
    liq.move_to(bulb.get_center(), aligned_edge=DOWN)
    ticks = VGroup(*[Line([0.13, -h / 2 + 0.3 + k * 0.2, 0], [0.24, -h / 2 + 0.3 + k * 0.2, 0], stroke_color=INK, stroke_width=2)
                     for k in range(int((h - 0.5) / 0.2))]).move_to(tube.get_center() + RIGHT * 0.06)
    return VGroup(tube, liq, bulb, ticks)


class W6U21(WordScene):
    GRADE, SEM = 6, 2
    UNIT = 1
    EP_TITLE = "계절의 변화"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 계절의 변화 단원의 낱말 여덟 개를 배워요. 태양 고도, 태양 고도 측정기, 남중, 태양의 남중 고도, "
                   "기온, 낮의 길이, 태양 에너지양, 계절의 변화예요.",
                   per_row=4)
        self.w_alt()
        self.w_meter()
        self.w_noon()
        self.w_noon_alt()
        self.w_temp()
        self.w_daylen()
        self.w_energy()
        self.w_season()
        self.quiz([
            (["태양이 지표면과 이루는 각"], "ㅌㅇ ㄱㄷ", "태양 고도",
             "태양이 지표면과 이루는 각을 무엇이라고 할까요?", "정답은 태양 고도예요."),
            (["하루 중 태양 고도가 가장 높을 때", "태양이 정남쪽에 오는 것"], "ㄴㅈ", "남중",
             "하루 중 태양 고도가 가장 높을 때, 태양이 정남쪽에 오는 것을 무엇이라고 할까요?", "정답은 남중이에요."),
            (["태양이 남중했을 때의 태양 고도"], "ㅌㅇㅇ ㄴㅈ ㄱㄷ", "태양의 남중 고도",
             "태양이 남중했을 때의 태양 고도를 무엇이라고 할까요?", "정답은 태양의 남중 고도예요."),
            (["태양이 뜰 때부터 질 때까지", "걸리는 시간"], "ㄴㅇ ㄱㅇ", "낮의 길이",
             "태양이 뜰 때부터 질 때까지 걸리는 시간을 무엇이라고 할까요?", "정답은 낮의 길이예요."),
        ])
        self.closing(f"태양의 남중 고도가 높은 {r_('여름')}은 낮이 길고 더워요\n"
                     f"지구의 자전축이 {o('기울어진 채')} 공전해 계절이 변해요",
                     next_preview="과학 낱말 사전 6학년 2학기 · 물질의 연소")
        self.wait(0.5)

    # ── 1. 태양 고도 ──
    def w_alt(self):
        self.word_intro(1, "태양 고도", ["태양이 지표면과 이루는 각"],
                        "첫 번째 낱말은 태양 고도예요. 태양 고도.",
                        "태양의 높이는 태양이 지표면과 이루는 각으로 나타낼 수 있어요. 이 각을 태양 고도라고 해요.",
                        sub_mean=f"태양이 {o('지표면')}과 이루는 각")
        sky = Rectangle(width=12.4, height=3.4, fill_color=K.SKY, fill_opacity=1, stroke_width=0).move_to([0, 0.4, 0])
        gr = Rectangle(width=12.4, height=0.75, fill_color=K.GRASS, fill_opacity=1, stroke_width=0).move_to([0, -1.6, 0])
        labs = VGroup(T("동", 30).move_to([-5.4, -1.6, 0]), T("남", 30).move_to([0, -1.6, 0]), T("서", 30).move_to([5.4, -1.6, 0]))
        ground = np.array([0, -1.22, 0])
        pts = [np.array([-5.2 + 10.4 * u, -1.22 + 2.85 * math.sin(math.pi * u), 0]) for u in np.linspace(0, 1, 41)]
        from manim import VMobject, DashedVMobject
        pm = VMobject(stroke_color="#E08A00", stroke_width=5)
        pm.set_points_smoothly(pts)
        path = DashedVMobject(pm, num_dashes=40)
        suns = VGroup(*[K.sun_icon(0.28).move_to(pts[i]) for i in (6, 20, 34)])
        self.say(f"하루 동안 태양은 {o('동쪽 → 남쪽 → 서쪽')}으로 움직여요",
                 "하루 동안 태양을 관찰하면, 태양은 동쪽에서 남쪽을 지나 서쪽으로 움직이며 높이도 달라져요.")
        self.play(FadeIn(sky), FadeIn(gr), FadeIn(labs), run_time=0.6)
        self.play(Create(path), FadeIn(suns, lag_ratio=0.4), run_time=1.6)
        self.settle()
        s = suns[0].get_center()
        obs = Dot(ground + LEFT * 1.6, radius=0.08, color=INK)
        ray = Line(obs.get_center(), s, stroke_color=RED, stroke_width=5)
        flat = Line(obs.get_center(), obs.get_center() + LEFT * 2.4, stroke_color=RED, stroke_width=5)
        ang = math.degrees(math.atan2(s[1] - obs.get_center()[1], s[0] - obs.get_center()[0]))
        arc = Arc(radius=0.8, start_angle=ang * K.RAD, angle=(180 - ang) * K.RAD, arc_center=obs.get_center(),
                  stroke_color=RED, stroke_width=5)
        lab = K.label("태양 고도", RED, 28).move_to([-0.2, -0.45, 0])
        self.say(f"태양과 지표면이 이루는 이 각이 {o('태양 고도')}예요",
                 "태양과 지표면이 이루는 이 각이 바로 태양 고도예요. 태양이 높이 뜰수록 태양 고도가 커요.")
        self.play(Create(flat), Create(ray), Create(arc), FadeIn(obs), FadeIn(lab), run_time=1.0)
        self.settle()
        self.repeat("태양 고도")

    # ── 2. 태양 고도 측정기 ──
    def w_meter(self):
        self.word_intro(2, "태양 고도 측정기", ["태양 고도를 재는 도구"],
                        "두 번째 낱말은 태양 고도 측정기예요. 태양 고도 측정기.",
                        "태양 고도 측정기는 태양 고도를 재는 도구예요. 태양 고도는 태양 고도 측정기를 이용해 측정할 수 있어요.",
                        sub_mean=f"태양 고도를 {o('재는')} 도구")
        gn = K.gnomon(40, 1.5, x0=-4.2, y0=-1.4, deg_label="40°", size=30, board_w=4.4, sun_d=2.2)
        steps = VGroup(*[text_card([t], size=28, w=6.2) for t in
                         ("① 그림자가 자와 나란하게 놓기", "② 각도기 중심을 그림자 끝에 맞추기", "③ 실을 그림자 끝까지 당기기")]
                       ).arrange(DOWN, buff=0.18).move_to([3.3, 0.3, 0])
        self.say(f"{o('수수깡')}과 {o('실')}로 만든 측정기로 재요",
                 "수수깡과 실로 만든 측정기로 태양 고도를 재 봐요. 막대기의 그림자를 이용해요.")
        self.play(FadeIn(gn), run_time=0.8)
        for st in steps:
            self.play(FadeIn(st, shift=LEFT * 0.2), run_time=0.45)
        self.settle()
        t = text_card([f"{o('실')}과 {o('그림자')}가 이루는 각이", "태양 고도예요"], size=30, w=6.2).move_to([3.3, 0.3, 0])
        self.say(f"실과 그림자가 이루는 각이 {o('태양 고도')}예요",
                 "실과 그림자가 이루는 각을 각도기로 읽으면 태양 고도를 알 수 있어요.")
        self.play(FadeOut(steps), FadeIn(t), Indicate(gn.arc, color=ORANGE), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        a = K.gnomon(40, 0.9, x0=-5.6, y0=-1.2, rays=False, sun=False, deg_label="40°", size=28, board_w=2.6)
        b = K.gnomon(40, 1.8, x0=-1.6, y0=-1.2, rays=False, sun=False, deg_label="40°", size=28, board_w=3.8)
        la = K.label("짧은 막대기", INK, 24).move_to([-4.9, 0.6, 0])
        lb = K.label("긴 막대기", INK, 24).move_to([-0.6, 1.3, 0])
        card = text_card([f"막대기가 길면 그림자도 길어져서", f"태양 고도는 {o('달라지지 않아요')}"], size=26, w=5.0).move_to([4.2, -0.3, 0])
        self.say(f"막대기 길이가 달라져도 태양 고도는 {o('달라지지 않아요')}",
                 "막대기의 길이가 달라지면 태양 고도는 어떻게 될까요? 막대기가 길면 그림자도 길어져서, 태양 고도는 달라지지 않아요.")
        self.play(FadeIn(a), FadeIn(b), FadeIn(la), FadeIn(lb), run_time=0.8)
        self.play(FadeIn(card), run_time=0.5)
        self.settle()
        self.repeat("태양 고도 측정기")

    # 하늘 위 태양의 길(남중)
    def _sky(self):
        sky = Rectangle(width=12.4, height=3.4, fill_color=K.SKY, fill_opacity=1, stroke_width=0).move_to([0, 0.4, 0])
        gr = Rectangle(width=12.4, height=0.75, fill_color=K.GRASS, fill_opacity=1, stroke_width=0).move_to([0, -1.6, 0])
        labs = VGroup(T("동", 30).move_to([-5.4, -1.6, 0]), T("남", 30).move_to([0, -1.6, 0]), T("서", 30).move_to([5.4, -1.6, 0]))
        pts = [np.array([-5.0 + 10 * u, -1.22 + 2.85 * math.sin(math.pi * u), 0]) for u in np.linspace(0, 1, 41)]
        from manim import VMobject, DashedVMobject
        pm = VMobject(stroke_color="#E08A00", stroke_width=5)
        pm.set_points_smoothly(pts)
        return VGroup(sky, gr, labs), DashedVMobject(pm, num_dashes=40), pts

    # ── 3. 남중 ──
    def w_noon(self):
        self.word_intro(3, "남중", ["하루 중 태양 고도가 가장 높을 때", "태양이 정남쪽에 오는 것"],
                        "세 번째 낱말은 남중이에요. 남중.",
                        "하루 중 태양 고도가 가장 높을 때 태양이 남중했다고 해요. 이때 태양은 정남쪽에 있어요.",
                        sub_mean=f"태양이 {o('정남쪽')}에 와요")
        bg, path, pts = self._sky()
        sun = K.sun_icon(0.32).move_to(pts[4])
        self.play(FadeIn(bg), Create(path), FadeIn(sun), run_time=0.8)
        self.say("태양이 하늘을 따라 움직여요", "태양이 동쪽에서 떠올라 하늘을 따라 점점 높이 올라가요.")
        self.play(sun.animate.move_to(pts[20]), run_time=2.0)
        vl = DashedLine(pts[20] + DOWN * 0.4, [0, -1.22, 0], stroke_color=RED, stroke_width=4)
        lab = K.label("정남쪽 · 가장 높을 때 = 남중", RED, 28).move_to([3.3, 1.75, 0])
        self.say(f"가장 높이 올라 {o('정남쪽')}에 왔을 때 — {o('남중')}",
                 "태양이 가장 높이 올라 정남쪽에 왔을 때, 태양이 남중했다고 해요.")
        self.play(Create(vl), FadeIn(lab), Flash(sun, color=ORANGE), run_time=0.9)
        self.settle()
        self.repeat("남중")

    # ── 4. 태양의 남중 고도 ──
    def w_noon_alt(self):
        self.word_intro(4, "태양의 남중 고도", ["태양이 남중했을 때의 태양 고도"],
                        "네 번째 낱말은 태양의 남중 고도예요. 태양의 남중 고도.",
                        "하루 중 태양 고도가 가장 높을 때 태양이 남중했다고 하며, 이때의 태양 고도를 태양의 남중 고도라고 해요.",
                        sub_mean=f"남중했을 때의 {o('태양 고도')}")
        bg, path, pts = self._sky()
        sun = K.sun_icon(0.32).move_to(pts[20])
        o_ = np.array([-2.2, -1.22, 0])
        ray = Line(o_, pts[20], stroke_color=RED, stroke_width=5)
        flat = Line(o_, o_ + RIGHT * 3.0, stroke_color=RED, stroke_width=5)
        ang = math.degrees(math.atan2(pts[20][1] - o_[1], pts[20][0] - o_[0]))
        arc = Arc(radius=0.9, start_angle=0, angle=ang * K.RAD, arc_center=o_, stroke_color=RED, stroke_width=5)
        lab = K.label("태양의 남중 고도", RED, 28).move_to([-3.6, 0.1, 0])
        self.play(FadeIn(bg), Create(path), FadeIn(sun), run_time=0.7)
        self.say(f"남중했을 때의 태양 고도 = {o('태양의 남중 고도')}",
                 "태양이 남중했을 때 태양과 지표면이 이루는 각, 곧 그때의 태양 고도가 태양의 남중 고도예요.")
        self.play(Create(flat), Create(ray), Create(arc), FadeIn(lab), run_time=1.0)
        self.settle()
        self.repeat("태양의 남중 고도")

    # ── 5. 기온 ──
    def w_temp(self):
        self.word_intro(5, "기온", ["공기의 온도"],
                        "다섯 번째 낱말은 기온이에요. 기온.",
                        "기온은 공기의 온도예요.",
                        sub_mean=f"{o('공기')}의 온도")
        fb = VGroup(RoundedRectangle(corner_radius=0.15, width=5.4, height=3.1, fill_color="#DDEFD5", fill_opacity=1,
                                     stroke_color=SOFT, stroke_width=3), thermometer(2.3))
        ph = photo_or("w6u21/weather_shelter", 5.6, fb).move_to([-3.3, 0.15, 0])
        cap = F.caption(ph, "백엽상", 24)
        t = text_card([f"기온은 {o('그늘진 곳')}", f"높이 {o('1.5 m')} 정도에서 재요"], size=30, w=5.8).move_to([3.4, 0.6, 0])
        t2 = text_card(["백엽상 안에 온도계를 두어", "기온을 재기도 해요"], size=26, w=5.8).move_to([3.4, -1.2, 0])
        self.say(f"기온은 {o('그늘진 곳')}, 높이 {o('1.5 m')} 정도에서 재요",
                 "기온은 햇빛이 직접 닿지 않는 그늘진 곳에서, 높이 1.5 미터 정도에서 재요.")
        self.play(FadeIn(ph), FadeIn(cap), FadeIn(t), run_time=0.7)
        self.settle()
        self.say("백엽상 안에 온도계를 두어 재기도 해요",
                 "기상 관측을 하는 곳에서는 햇빛을 가려 주는 흰 상자인 백엽상 안에 온도계를 두어 기온을 재기도 해요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ga = K.LineGraph(XS, 30, 55, 5, w=3.5, h=2.4, center=(-4.35, 0.55), title="태양 고도", unit="(°)", size=20, xsize=18, col=K.ALT_COL)
        gs = K.LineGraph(XS, 0, 20, 5, w=3.5, h=2.4, center=(0.15, 0.55), title="그림자 길이", unit="(cm)", size=20, xsize=18, col=K.SHD_COL)
        gt = K.LineGraph(XS, 20, 30, 2, w=3.5, h=2.4, center=(4.65, 0.55), title="기온", unit="(°C)", size=20, xsize=18, col=K.TMP_COL)
        la, ls, lt = ga.line(ALT, K.ALT_COL), gs.line(SHD, K.SHD_COL), gt.line(TMP, K.TMP_COL)
        da, ds, dt = ga.dots(ALT, K.ALT_COL), gs.dots(SHD, K.SHD_COL), gt.dots(TMP, K.TMP_COL)
        self.say("하루 동안 태양 고도, 그림자 길이, 기온을 재어 그래프로 나타냈어요",
                 "하루 동안 한 시간 간격으로 태양 고도, 그림자 길이, 기온을 재어 꺾은선그래프로 나타냈어요.")
        self.play(FadeIn(ga), FadeIn(gs), FadeIn(gt), run_time=0.7)
        self.play(FadeIn(da), FadeIn(ds), FadeIn(dt), Create(la), Create(ls), Create(lt), run_time=1.4)
        self.settle()
        card = text_card([f"태양 고도가 높아지면 그림자 길이는 {g('짧아지고')}, 기온은 {r_('높아져요')}"], size=26).move_to([0, -1.75, 0])
        self.say(f"태양 고도가 높아지면 그림자는 {g('짧아지고')} 기온은 {r_('높아져요')}",
                 "하루 동안 태양 고도가 높아질수록 그림자 길이는 짧아지고, 기온은 높아져요.")
        self.play(FadeIn(card), run_time=0.5)
        self.settle()
        self.play(FadeOut(card), run_time=0.3)
        ma = K.pointer(da[3].get_center(), (-4.35, -1.55), "오후 12시 30분 무렵", K.ALT_COL, 22)
        mt = K.pointer(dt[5].get_center(), (4.65, -1.55), "오후 2시 30분 무렵", K.TMP_COL, 22)
        self.say(f"기온은 태양 고도보다 {o('조금 늦게')} 가장 높아요",
                 "태양 고도는 오후 열두 시 삼십 분 무렵에 가장 높지만, 기온은 오후 두 시 삼십 분 무렵에 가장 높아요. "
                 "태양 빛을 받은 지표면이 데워지고, 그 위의 공기가 데워지는 데 시간이 걸리기 때문이에요.")
        self.play(FadeIn(ma), FadeIn(mt), run_time=0.8)
        self.settle()
        self.repeat("기온")

    # ── 6. 낮의 길이 ──
    def w_daylen(self):
        self.word_intro(6, "낮의 길이", ["태양이 뜰 때부터 질 때까지", "걸리는 시간"],
                        "여섯 번째 낱말은 낮의 길이예요. 낮의 길이.",
                        "낮의 길이는 태양이 뜰 때부터 질 때까지 걸리는 시간이에요.",
                        sub_mean=f"태양이 {o('뜰 때부터 질 때까지')}")
        xs = [f"{m}월" for m in MON]
        gr = K.LineGraph(xs, 20, 80, 10, w=9.0, h=2.9, center=(0, 0.1), unit="(°)", col=K.ALT_COL, size=22, xsize=22,
                         r_range=(9, 16, 1), r_unit="(시간)", r_col=K.DAY_COL)
        la, lb = gr.line(NALT, K.ALT_COL), gr.line(DAY, K.DAY_COL, right=True)
        da, db = gr.dots(NALT, K.ALT_COL), gr.dots(DAY, K.DAY_COL, right=True)
        leg = VGroup(VGroup(Line(ORIGIN, RIGHT * 0.5, stroke_color=K.ALT_COL, stroke_width=6), T("태양의 남중 고도", 22, K.ALT_COL)).arrange(RIGHT, buff=0.15),
                     VGroup(Line(ORIGIN, RIGHT * 0.5, stroke_color=K.DAY_COL, stroke_width=6), T("낮의 길이", 22, K.DAY_COL)).arrange(RIGHT, buff=0.15)
                     ).arrange(RIGHT, buff=0.6).move_to([0, 1.95, 0])
        self.say("서울의 매월 21일 태양의 남중 고도와 낮의 길이예요",
                 "서울의 매월 이십일 일 태양의 남중 고도와 낮의 길이를 조사해 한 모눈에 그래프로 나타냈어요.")
        self.play(FadeIn(gr), FadeIn(leg), run_time=0.7)
        self.play(FadeIn(da), Create(la), FadeIn(db), Create(lb), run_time=1.6)
        self.settle()
        p6 = K.pointer(db[3].get_center(), (-4.2, -2.15), "6월 · 14시간 45분 (가장 길어요)", K.DAY_COL, 22)
        p12 = K.pointer(db[9].get_center(), (3.9, -2.15), "12월 · 9시간 33분 (가장 짧아요)", K.DAY_COL, 22)
        self.say(f"남중 고도가 {o('높을수록')} 낮의 길이가 {o('길어요')}",
                 "남중 고도가 가장 높은 6월에 낮의 길이가 14시간 45분으로 가장 길고, 남중 고도가 가장 낮은 12월에 "
                 "9시간 33분으로 가장 짧아요. 태양의 남중 고도가 높을수록 낮의 길이가 길어요.")
        self.play(FadeIn(p6), FadeIn(p12), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        d = K.SkyDome(R=3.4, k=0.3, center=(-2.2, -1.0), labels=True, size=26)
        su = d.sun_path(23.44, K.SUMMER, 7)
        wi = d.sun_path(-23.44, K.WINTER, 7)
        suns = VGroup(K.sun_icon(0.22).move_to(su.noon), K.sun_icon(0.22).move_to(wi.noon))
        leg2 = VGroup(*[VGroup(Line(ORIGIN, RIGHT * 0.5, stroke_color=c, stroke_width=7), T(n, 26, c)).arrange(RIGHT, buff=0.15)
                        for n, c in (("여름", K.SUMMER), ("겨울", K.WINTER))]).arrange(DOWN, buff=0.25, aligned_edge=LEFT).move_to([4.4, 1.5, 0])
        card = text_card([f"여름: 높이, {r_('길게')} 지나가요", f"겨울: 낮게, {b_('짧게')} 지나가요"], size=26, w=4.6).move_to([4.4, -0.6, 0])
        self.say(f"여름에는 태양이 높이, {r_('길게')} 지나가요",
                 "계절에 따라 태양이 지나는 길도 달라요. 여름에는 태양이 남쪽 하늘 높이 지나가서 하늘에 떠 있는 시간이 길고, "
                 "겨울에는 낮게 지나가서 낮의 길이가 짧아요.")
        self.play(FadeIn(d), FadeIn(leg2), run_time=0.6)
        self.play(Create(su), Create(wi), FadeIn(suns), run_time=1.6)
        self.play(FadeIn(card), run_time=0.5)
        self.settle()
        self.repeat("낮의 길이")

    # ── 7. 태양 에너지양 ──
    def w_energy(self):
        self.word_intro(7, "태양 에너지양", ["일정한 면적의 지표면이", "받는 태양 에너지의 양"],
                        "일곱 번째 낱말은 태양 에너지양이에요. 태양 에너지양.",
                        "태양 에너지양은 일정한 면적의 지표면이 받는 태양 에너지의 양이에요.",
                        sub_mean=f"{o('일정한 면적')}이 받는 에너지")
        a = K.beam_panel(70, cx=-3.3, y=-1.1, length=2.4, show_count=True, size=26)
        la = K.label("태양 고도가 높을 때", INK, 24).move_to([-1.0, 1.2, 0])
        b = K.beam_panel(30, cx=3.3, y=-1.1, length=2.4, show_count=True, size=26)
        lb = K.label("태양 고도가 낮을 때", INK, 24).move_to([4.6, 1.2, 0])
        self.say(f"같은 빛이라도 태양 고도가 {o('높으면')} 좁은 면적에 모여요",
                 "같은 빛줄기라도 태양 고도가 높으면 빛이 좁은 면적에 모여서, 노란 칸에 닿는 빛줄기가 많아요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.8)
        self.settle()
        self.say(f"태양 고도가 {b_('낮으면')} 넓게 퍼져요",
                 "태양 고도가 낮으면 같은 빛이 넓은 면적에 퍼져서, 노란 칸에 닿는 빛줄기가 적어요.")
        self.play(FadeIn(b), FadeIn(lb), run_time=0.8)
        self.settle()
        card = text_card(["태양 고도가 높아질수록", "일정한 면적의 지표면이 받는", f"태양 에너지양이 {o('많아져요')}"], size=34, w=9.0).move_to([0, 0.2, 0])
        self.say(f"태양 고도가 높아질수록 태양 에너지양이 {o('많아져요')}",
                 "태양 고도가 높아질수록 일정한 면적의 지표면이 받는 태양 에너지양이 많아집니다. "
                 "반대로 태양 고도가 낮아질수록 일정한 면적의 지표면이 받는 태양 에너지양이 적어집니다.")
        self.play(FadeOut(VGroup(a, b, la, lb)), FadeIn(card), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        t = text_card([f"{r_('여름')}에는 태양의 남중 고도가 높아", "일정한 면적의 지표면이 받는",
                       f"태양 에너지양이 {o('많아')} 더워요"], size=30, w=6.0).move_to([-3.3, 0.0, 0])
        t2 = text_card([f"{b_('겨울')}에는 태양의 남중 고도가 낮아", "일정한 면적의 지표면이 받는",
                        f"태양 에너지양이 {b_('적어')} 추워요"], size=30, w=6.0).move_to([3.3, 0.0, 0])
        self.say(f"여름에 덥고 겨울에 추운 까닭이에요",
                 "여름에는 태양의 남중 고도가 높아 일정한 면적의 지표면이 받는 태양 에너지양이 많고, "
                 "겨울에는 적기 때문에 여름에는 덥고 겨울에는 추워요.")
        self.play(FadeIn(t), FadeIn(t2), run_time=0.7)
        self.settle()
        self.repeat("태양 에너지양")

    # ── 8. 계절의 변화 ──
    def w_season(self):
        self.word_intro(8, "계절의 변화", ["계절에 따라 태양의 남중 고도,", "낮의 길이, 기온이 달라지는 것"],
                        "여덟 번째 낱말은 계절의 변화예요. 계절의 변화.",
                        "계절의 변화는 계절에 따라 태양의 남중 고도, 낮의 길이, 기온이 달라지는 것이에요.",
                        sub_mean=f"계절에 따라 {o('달라지는')} 것")
        bg = RoundedRectangle(corner_radius=0.2, width=13.0, height=4.75, fill_color="#0B1636", fill_opacity=1, stroke_width=0).move_to([0, -0.15, 0])
        ov = K.orbit_view(tilt=0.0, rx=4.3, ry=1.35, center=(0, -0.2), er=0.36, size=24)
        note = K.label("자전축이 수직이라면", RED, 26).move_to([-3.9, 1.75, 0])
        self.say(f"자전축이 {r_('수직')}인 채 공전하면 계절의 변화가 생기지 않아요",
                 "지구의 자전축이 수직인 채 공전하면 태양의 남중 고도가 달라지지 않아 계절의 변화가 생기지 않아요.")
        self.play(FadeIn(bg), FadeIn(ov), FadeIn(note), run_time=0.8)
        self.settle()
        ov2 = K.orbit_view(tilt=23.5, rx=4.3, ry=1.35, center=(0, -0.2), er=0.36, size=24)
        note2 = K.label("실제 지구: 기울어진 채 공전", GREEN, 26).move_to([-3.9, 1.75, 0])
        self.say(f"자전축이 {o('기울어진 채')} 태양 주위를 공전하기 때문이에요",
                 "계절의 변화가 생기는 까닭은 지구의 자전축이 기울어진 채 태양 주위를 공전하기 때문입니다.")
        self.play(ReplacementTransform(ov, ov2), ReplacementTransform(note, note2), run_time=1.0)
        self.settle()
        z1 = K.label("여름: 남중 고도 높음", RED, 24).move_to([-3.9, -2.25, 0])
        z2 = K.label("겨울: 남중 고도 낮음", K.WINTER, 24).move_to([3.9, -2.25, 0])
        self.say(f"지구의 위치에 따라 남중 고도가 달라져요",
                 "자전축이 기울어진 채 공전하면, 지구의 위치에 따라 우리나라의 태양의 남중 고도가 달라져요. "
                 "여름에는 남중 고도가 높고, 겨울에는 낮아요.")
        self.play(Indicate(ov2.earths["여름"], color=ORANGE, scale_factor=1.5), FadeIn(z1), run_time=0.9)
        self.play(Indicate(ov2.earths["겨울"], color=ORANGE, scale_factor=1.5), FadeIn(z2), run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        t = text_card([f"우리나라가 {r_('여름')}일 때", f"남반구에 있는 나라는 {b_('겨울')}이에요"], size=32, w=8.4).move_to([0, 0.5, 0])
        t2 = text_card([f"여름에 더운 것은 태양과 가까워서가 {o('아니에요')}"], size=28, w=8.4).move_to([0, -1.4, 0])
        self.say(f"우리나라가 여름일 때 남반구는 {b_('겨울')}이에요",
                 "그래서 우리나라가 여름일 때 남반구에 있는 나라는 겨울이에요. 계절이 반대예요.")
        self.play(FadeIn(t), run_time=0.6)
        self.settle()
        self.say(f"태양과의 거리 때문이 {o('아니에요')}",
                 "여름에 더운 것은 지구가 태양과 가까워서가 아니에요. 자전축이 기울어진 채 공전하기 때문이에요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("계절의 변화")


class w6u21(W6U21):
    pass
