"""「수학 원리 돋보기」 2학년 53화 — 표와 그래프는 무엇이 좋을까? (2-2 5단원 표와 그래프 5~6차시, 화 코드 2-2-5-c)

같은 자료의 표와 그래프 견주기 → 표는 항목별 수와 합계를, 그래프는 많고 적음을 한눈에
→ 그래프를 보고 알 수 있는 것 말하기 → 우리 반 놀이 정하기(조사 → 표 → 그래프 → 의견) / 해 볼까요 2문제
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


def table(heads, vals, w=1.6, w0=2.6, size=38, col=GREEN):
    top, bot = VGroup(), VGroup()
    for k, (hv, vv) in enumerate(zip(heads, vals)):
        ww = w0 if k == 0 else w
        r1 = Rectangle(width=ww, height=0.85, fill_color=col, fill_opacity=0.25, stroke_color=INK, stroke_width=3)
        r2 = Rectangle(width=ww, height=0.85, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
        top.add(VGroup(r1, T(hv, size, INK).move_to(r1)))
        bot.add(VGroup(r2, T(vv, size, INK).move_to(r2)))
    top.arrange(RIGHT, buff=0); bot.arrange(RIGHT, buff=0)
    return VGroup(top, bot).arrange(DOWN, buff=0)


def ograph(names, counts, mark="○", cell=0.62, maxn=6, col=BLUE):
    """○ 그래프: 가로 이름, 세로 칸(아래에서부터)"""
    g_ = VGroup()
    cols = VGroup()
    for k, (nm, c) in enumerate(zip(names, counts)):
        x = k * max(cell * 2.0, 1.25)
        cells = VGroup(*[Square(cell, stroke_color=INK, stroke_width=2).move_to([x, (j + 0.5) * cell, 0]) for j in range(maxn)])
        ms = VGroup(*[T(mark, int(cell * 60), col).move_to([x, (j + 0.5) * cell, 0]) for j in range(c)])
        lab = T(nm, 28, INK).move_to([x, -0.35, 0])
        cols.add(VGroup(cells, ms, lab))
    ylab = VGroup(*[T(str(j + 1), 26, SOFT).move_to([-cell * 1.1, (j + 0.5) * cell, 0]) for j in range(maxn)])
    g_.add(cols, ylab)
    return g_


class G2Ep53(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 53
    EP_TITLE = "표와 그래프는 무엇이 좋을까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.compare()
        self.read()
        self.decide()
        self.qa("해 볼까요?", "조사한 학생이 모두 몇 명인지 알기 쉬운 것은\n표일까요, 그래프일까요?", "표? 그래프?",
                "해 볼까요? 조사한 학생이 모두 몇 명인지 알아보기 쉬운 것은 표일까요, 그래프일까요?",
                f"합계 칸이 있는 {g('표')}", f"{g('표')}", "표에는 합계 칸이 있어서 전체 학생 수를 바로 알 수 있어요.", qsize=52)
        self.qa("해 볼까요? 2", "가장 많은 것과 가장 적은 것을 한눈에\n알아보기 쉬운 것은?", "표? 그래프?",
                "하나 더 해 볼까요? 가장 많은 것과 가장 적은 것을 한눈에 알아보기 쉬운 것은 표일까요, 그래프일까요?",
                f"높이로 견주는 {g('그래프')}", f"{g('그래프')}", "그래프는 ○의 높이로 많고 적음을 한눈에 비교할 수 있어요.", qsize=52, last=True)
        self.closing(f"{b('표')}는 항목별 수와 합계를 알기 쉽고\n{o('그래프')}는 많고 적음을 한눈에 비교하기 쉬워요",
                     next_preview="2학년 54화 · 무늬의 규칙: 반복과 돌리기")
        self.wait(0.5)

    def compare(self):
        self.section("표와 그래프 견주기")
        tb = table(["놀이", "피구", "술래", "줄넘기", "합계"], ["학생 수", "6", "4", "3", "13"], 1.15, 1.8, 30).move_to([-3.4, 1.0, 0])
        gr = ograph(["피구", "술래", "줄넘기"], [6, 4, 3], maxn=6, cell=0.42).move_to([3.4, 0.8, 0])
        self.say("같은 자료", "우리 반이 하고 싶은 놀이를 조사해 표와 그래프로 나타냈어요. 같은 자료예요.")
        self.play(FadeIn(tb), FadeIn(gr), run_time=0.8)
        l1 = M(f"{b('표')}: 수와 합계를 바로", 44).next_to(tb, DOWN, buff=0.4)
        l2 = M(f"{o('그래프')}: 많고 적음이 한눈에", 44).move_to([3.2, -1.5, 0])
        self.say("좋은 점", "표에서는 놀이마다 몇 명인지와 합계를 바로 알 수 있고, 그래프에서는 어느 놀이가 가장 많은지 한눈에 보여요.")
        self.play(FadeIn(l1), FadeIn(l2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("그래프를 보고 말해요")
        gr = ograph(["피구", "술래", "줄넘기"], [6, 4, 3], maxn=6, cell=0.45).move_to([-4.6, 0.6, 0])
        rows = VGroup(M(f"피구를 하고 싶은 학생이 {b('가장 많아요')}", 44), M(f"줄넘기가 {o('가장 적어요')}", 44), M(f"피구는 술래잡기보다 {g('2명')} 더 많아요", 44)).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        rows.scale(min(1, 9.2 / rows.width)).move_to([0, 0.6, 0]).align_to([-2.3, 0, 0], LEFT)
        self.say("알 수 있는 것", "그래프를 보고 알 수 있는 것을 말해 볼까요? 피구가 가장 많고, 줄넘기가 가장 적어요. 피구는 술래잡기보다 2명 더 많아요.")
        self.play(FadeIn(gr), run_time=0.5)
        for r in rows:
            self.play(FadeIn(r), run_time=0.45)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def decide(self):
        self.section("우리 반 놀이 정하기")
        steps = VGroup(*[VGroup(RoundedRectangle(width=2.3, height=1.0, corner_radius=0.15, fill_color=c, fill_opacity=0.3, stroke_color=INK, stroke_width=3), T(t, 34, INK))
                         for t, c in (("조사하기", BLUE), ("표로", GREEN), ("그래프로", ORANGE), ("의견 내기", PURPLE))])
        for s_ in steps:
            s_[1].move_to(s_[0])
        steps.arrange(RIGHT, buff=0.5).move_to([0, 1.0, 0])
        arrows = VGroup(*[Arrow(steps[k].get_right(), steps[k + 1].get_left(), buff=0.05, color=INK, stroke_width=4) for k in range(3)])
        self.say("차례대로", "놀이 시간에 할 놀이를 정할 때도 조사하고, 표와 그래프로 나타내고, 그것을 보고 의견을 말할 수 있어요.")
        self.play(LaggedStart(*[FadeIn(s_) for s_ in steps], lag_ratio=0.3), FadeIn(arrows), run_time=1.2)
        t = M("\"피구를 하고 싶은 친구가 가장 많으니 피구를 해요!\"", 46).move_to([0, -0.7, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
