"""「수학 원리 돋보기」 2학년 49화 — 하루는 24시간, 오전과 오후 (2-2 4단원 시각과 시간 7차시, 화 코드 2-2-4-f)

생활 계획표(잠·학교·놀이) → 짧은바늘이 하루에 두 바퀴 → 하루 = 24시간
→ 밤 12시~낮 12시 오전, 낮 12시~밤 12시 오후 → 오전·오후 넣어 말하기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Arrow, Circle, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon,
                   Rectangle, RoundedRectangle, Square, SurroundingRectangle, Transform, Triangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import (LowScene, RED, PURPLE, YELLOW, blocks, bar, cube, cubes, dot, dots, flat100, kid, number_line, poly, ruler, stick10,
                    tens_ones, unit1, cube1000, place_table, vcalc, clock, ten_frame)


import math
import numpy as np


def clk(h, m, r=1.6, center=(0, 0, 0)):
    """눈금 시계: VGroup(판, 눈금, 숫자, 짧은바늘, 긴바늘, 점)"""
    from manim import Dot
    c = np.array(center, dtype=float)
    face = Circle(radius=r, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=6).move_to(c)
    tk = VGroup()
    for k in range(60):
        a = math.radians(6 * k)
        d = np.array([math.sin(a), math.cos(a), 0])
        tk.add(Line(c + d * r * (0.86 if k % 5 == 0 else 0.92), c + d * r * 0.98, color=INK, stroke_width=4 if k % 5 == 0 else 2))
    nums = VGroup(*[T(str(k), int(r * 20), INK).move_to(c + 0.70 * r * np.array([math.sin(math.radians(30 * k)), math.cos(math.radians(30 * k)), 0])) for k in range(1, 13)])
    am = math.radians(6 * m)
    ah = math.radians(30 * (h % 12) + 0.5 * m)
    mh = Line(c, c + 0.84 * r * np.array([math.sin(am), math.cos(am), 0]), color=BLUE, stroke_width=7)
    hh = Line(c, c + 0.5 * r * np.array([math.sin(ah), math.cos(ah), 0]), color=ORANGE, stroke_width=11)
    return VGroup(face, tk, nums, hh, mh, Dot(c, radius=0.08, color=INK))


def R(mob, y, x0=-2.0, wmax=7.6):
    """오른쪽 글: 왼쪽 끝을 x0에 맞추고 너무 길면 줄임"""
    if mob.width > wmax:
        mob.scale(wmax / mob.width)
    return mob.move_to([0, y, 0]).align_to([x0, 0, 0], LEFT)


def set_time(S, ck, h, m, run_time=1.0):
    """시계 바늘을 h시 m분으로 옮김(Transform)"""
    from manim import Transform
    new = clk(h, m, ck[0].width / 2, ck[0].get_center())
    S.play(Transform(ck[3], new[3]), Transform(ck[4], new[4]), run_time=run_time)


class G2Ep49(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 49
    EP_TITLE = "하루는 24시간, 오전과 오후"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.plan()
        self.two_laps()
        self.am_pm()
        self.speak()
        self.qa("해 볼까요?", f"1일 = {o('□')}시간", "하루는 몇 시간?", "해 볼까요? 하루는 몇 시간일까요?",
                f"짧은바늘 두 바퀴 → {g('24시간')}", f"{g('24시간')}", "짧은바늘은 하루에 시계를 두 바퀴 돌아요. 12시간이 두 번이니까 24시간이에요.", qsize=84)
        self.qa("해 볼까요? 2", "오전 10시에 출발해서 오후 2시에 도착했어요.\n걸린 시간은 몇 시간일까요?", "걸린 시간은?",
                "하나 더 해 볼까요? 오전 10시에 출발해서 오후 2시에 도착했어요. 걸린 시간은 몇 시간일까요?",
                f"10시 → 12시(2시간) → 2시(2시간) → {g('4시간')}", f"{g('4시간')}", "오전 10시에서 낮 12시까지 2시간, 낮 12시에서 오후 2시까지 2시간. 모두 4시간이에요.", qsize=50, last=True)
        self.closing(f"하루는 {g('24시간')}이에요\n밤 12시부터 낮 12시까지는 {b('오전')}, 낮 12시부터 밤 12시까지는 {o('오후')}",
                     next_preview="2학년 50화 · 1주일, 1개월, 1년")
        self.wait(0.5)

    def plan(self):
        self.section("생활 계획표")
        from manim import AnnularSector
        c = np.array([-3.0, 0.3, 0])
        parts = [(0, 7, "#9CB8E8", "잠"), (7, 8, YELLOW, "아침"), (8, 13, GREEN, "학교"), (13, 18, ORANGE, "놀이·공부"), (18, 21, PURPLE, "저녁"), (21, 24, "#9CB8E8", "잠")]
        secs = VGroup()
        for a, b_, col, nm in parts:
            sec = AnnularSector(inner_radius=0, outer_radius=2.0, angle=-2 * PI * (b_ - a) / 24, start_angle=PI / 2 - 2 * PI * a / 24, fill_color=col, fill_opacity=0.8, stroke_color=INK, stroke_width=2).shift(c)
            mid = PI / 2 - 2 * PI * (a + b_) / 48
            secs.add(VGroup(sec, T(nm, 26, INK).move_to(c + 1.3 * np.array([math.cos(mid), math.sin(mid), 0]))))
        self.say("하루 계획표", "하루 동안 하는 일을 둥근 생활 계획표에 나타냈어요. 잠자기, 학교 가기, 놀기, 저녁 먹기 … 한 바퀴가 하루예요.")
        self.play(FadeIn(secs, lag_ratio=0.15), run_time=1.2)
        labs = VGroup(*[T(str(k), 26, INK).move_to(c + 2.3 * np.array([math.sin(2 * PI * k / 24), math.cos(2 * PI * k / 24), 0])) for k in range(0, 24, 3)])
        self.play(FadeIn(labs), run_time=0.5)
        t = R(M(f"0시부터 24시까지\n하루는 {g('24시간')}", 52), 0.4, 0.0)
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def two_laps(self):
        self.section("짧은바늘이 두 바퀴")
        ck = clk(12, 0, 1.6, (-4.4, 0.3, 0))
        self.say("하루에 두 바퀴", "밤 12시에서 짧은바늘이 한 바퀴 돌면 낮 12시, 또 한 바퀴 돌면 다시 밤 12시예요. 하루에 두 바퀴를 돌아요.")
        self.play(FadeIn(ck), run_time=0.5)
        for hh in (3, 6, 9, 12):
            set_time(self, ck, hh, 0, 0.35)
        t = R(M(f"12시간 + 12시간 = {g('24시간')}\n1일 = 24시간", 54), 0.3)
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def am_pm(self):
        self.section("오전과 오후")
        n = 24
        x0, x1, y = -6.0, 6.0, 0.6
        w = (x1 - x0) / n
        cells = VGroup(*[Rectangle(width=w, height=0.6, fill_color=BLUE if k < 12 else ORANGE, fill_opacity=0.45, stroke_color=INK, stroke_width=1.5).move_to([x0 + w * (k + 0.5), y, 0]) for k in range(n)])
        labs = VGroup(*[T(str(h), 24, INK).move_to([x0 + w * k, y + 0.5, 0]) for k, h in zip(range(0, 25, 3), [12, 3, 6, 9, 12, 3, 6, 9, 12])])
        self.say("오전, 오후", "전날 밤 12시부터 낮 12시까지를 오전, 낮 12시부터 밤 12시까지를 오후라고 해요.")
        self.play(FadeIn(cells), FadeIn(labs), run_time=0.8)
        l1 = M(f"{b('오전')} (밤 12시 → 낮 12시)", 40).move_to([-3.0, -0.4, 0])
        l2 = M(f"{o('오후')} (낮 12시 → 밤 12시)", 40).move_to([3.2, -0.4, 0])
        self.play(FadeIn(l1), FadeIn(l2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def speak(self):
        self.section("오전·오후를 넣어 말해요")
        t1 = M(f"{b('오전')} 8시: 학교에 가요", 56).move_to([0, 1.2, 0])
        t2 = M(f"{o('오후')} 8시: 잠자리에 들 준비를 해요", 56).move_to([0, 0.1, 0])
        self.say("같은 8시라도", "시계로는 같은 8시라도 오전 8시와 오후 8시는 전혀 달라요. 그래서 오전, 오후를 넣어 말하면 정확해요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
