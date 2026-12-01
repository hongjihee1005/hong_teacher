"""「수학 원리 돋보기」 2학년 50화 — 1주일, 1개월, 1년 (2-2 4단원 시각과 시간 8차시, 화 코드 2-2-4-g)

달력 읽기(요일, 같은 요일은 7일마다) → 1주일 = 7일 → 1개월은 30일이나 31일(2월은 28일이나 29일)
→ 1년 = 12개월 → 주먹으로 달마다 날수 알기 → 몇 주 후 / 해 볼까요 2문제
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


def set_time(S, ck, h, m, run_time=1.0):
    """시계 바늘을 h시 m분으로 옮김(Transform)"""
    from manim import Transform
    new = clk(h, m, ck[0].width / 2, ck[0].get_center())
    S.play(Transform(ck[3], new[3]), Transform(ck[4], new[4]), run_time=run_time)


class G2Ep50(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 50
    EP_TITLE = "1주일, 1개월, 1년"
    OUT_DIR = HERE

    def cal(self, start_dow=3, days=30, cell=0.62, mark=None):
        g_ = VGroup()
        for k, d in enumerate("일월화수목금토"):
            g_.add(T(d, 30, RED if k == 0 else (BLUE if k == 6 else INK)).move_to([k * cell, 0, 0]))
        for dd in range(1, days + 1):
            idx = start_dow + dd - 1
            r, c = divmod(idx, 7)
            sq = Square(cell, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=1.5).move_to([c * cell, -(r + 1) * cell, 0])
            g_.add(VGroup(sq, T(str(dd), 26, RED if c == 0 else INK).move_to(sq)))
        return g_

    def construct(self):
        self.opening()
        self.week()
        self.month()
        self.year()
        self.fist()
        self.qa("해 볼까요?", f"2주일 = {o('□')}일", "며칠일까요?", "해 볼까요? 2주일은 며칠일까요?",
                f"7일 + 7일 = {g('14일')}", f"{g('14일')}", "1주일은 7일이니까 2주일은 7 곱하기 2, 14일이에요.", qsize=84)
        self.qa("해 볼까요? 2", "11월 5일 수요일에서 1주일 뒤는\n몇 월 며칠, 무슨 요일일까요?", "1주일 뒤는?",
                "하나 더 해 볼까요? 11월 5일 수요일에서 1주일 뒤는 몇 월 며칠, 무슨 요일일까요?",
                f"5 + 7 = 12 → {g('11월 12일 수요일')}", f"{g('11월 12일 수요일')}", "1주일 뒤는 7일 뒤예요. 5에 7을 더하면 12, 요일은 같은 수요일이에요.", qsize=52, asize=56, last=True)
        self.closing(f"1주일 = {b('7일')}, 1년 = {o('12개월')}\n한 달은 30일이나 31일, 2월은 28일이나 29일이에요",
                     next_preview="2학년 51화 · 조사한 것을 표로")
        self.wait(0.5)

    def week(self):
        self.section("달력 읽기")
        cl = self.cal(6, 30, 0.56).move_to([-2.2, 0.2, 0])
        self.say("11월 달력", "11월 달력을 볼까요? 맨 위에 요일이 있고, 날짜가 차례로 쓰여 있어요.")
        self.play(FadeIn(cl, lag_ratio=0.01), run_time=1.0)
        col = VGroup(*[cl[7 + d - 1] for d in (5, 12, 19, 26)])
        self.play(*[x[0].animate.set_fill(YELLOW, 0.8) for x in col], run_time=0.6)
        t = M(f"같은 요일은\n{o('7일마다')} 돌아와요\n1주일 = {b('7일')}", 52).move_to([4.2, 0.4, 0])
        self.say("7일마다", "같은 요일은 5일, 12일, 19일, 26일처럼 7일마다 돌아와요. 일요일부터 토요일까지 7일을 1주일이라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def month(self):
        self.section("1개월")
        rows = VGroup(M(f"1월 {b('31')} · 2월 {o('28(29)')} · 3월 {b('31')} · 4월 30", 50), M(f"5월 {b('31')} · 6월 30 · 7월 {b('31')} · 8월 {b('31')}", 50),
                      M(f"9월 30 · 10월 {b('31')} · 11월 30 · 12월 {b('31')}", 50)).arrange(DOWN, buff=0.35).move_to([0, 0.6, 0])
        self.say("달마다 날수", "1개월의 날수는 달마다 달라요. 30일인 달도 있고 31일인 달도 있어요. 2월은 28일이고, 4년에 한 번 29일이에요.")
        for r in rows:
            self.play(FadeIn(r), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def year(self):
        self.section("1년 = 12개월")
        ms = VGroup(*[VGroup(RoundedRectangle(width=1.2, height=0.8, corner_radius=0.1, fill_color=GREEN if k < 6 else ORANGE, fill_opacity=0.3, stroke_color=INK, stroke_width=2), T(f"{k + 1}월", 30, INK)) for k in range(12)])
        for m_ in ms:
            m_[1].move_to(m_[0])
        ms.arrange_in_grid(rows=2, buff=0.2).move_to([0, 0.9, 0])
        self.say("1월부터 12월까지", "1월부터 12월까지 12개월이 모이면 1년이에요.")
        self.play(LaggedStart(*[FadeIn(m_) for m_ in ms], lag_ratio=0.08), run_time=1.2)
        t = M(f"1년 = {g('12개월')}", 70).move_to([0, -0.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def fist(self):
        self.section("주먹으로 날수 알기")
        knuckles = VGroup()
        xs = [-3.0, -2.1, -1.2, -0.3, 0.6, 1.5, 2.4]
        for k, x in enumerate(xs):
            up = k % 2 == 0
            knuckles.add(Circle(radius=0.32, fill_color="#F6D2B0", fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([x, 1.4 if up else 1.0, 0]))
        names = ["1월", "2월", "3월", "4월", "5월", "6월", "7월"]
        labs = VGroup(*[T(nm, 28, BLUE if k % 2 == 0 else ORANGE).next_to(knuckles[k], DOWN, buff=0.15) for k, nm in enumerate(names)])
        self.say("튀어나온 곳은 31일", "주먹을 쥐고 손가락 뼈마디를 차례로 짚어 보세요. 튀어나온 곳은 31일, 들어간 곳은 30일이에요. 2월만 28일이나 29일이에요. 7월 다음 8월은 다시 처음 마디부터 세어요.")
        self.play(FadeIn(knuckles), FadeIn(labs), run_time=0.8)
        t = M(f"{b('튀어나온 곳')}: 31일 · {o('들어간 곳')}: 30일 (2월은 28일이나 29일)", 44).move_to([0, -0.7, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
