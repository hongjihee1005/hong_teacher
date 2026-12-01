"""「수학 원리 돋보기」 2학년 29화 — 뛰어 세기 (2-2 1단원 네 자리 수 6차시, 화 코드 2-2-1-d)

1000씩 뛰어 세기(천의 자리가 1씩) → 100씩 → 10씩 → 1씩, 어느 자리 숫자가 바뀌나
→ 거꾸로 뛰어 세기 → 9990 다음은? 받아올림이 생기는 뛰어 세기(3980 → 3990 → 4000) / 해 볼까요 2문제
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


CL = {1000: PURPLE, 100: GREEN, 10: BLUE, 1: ORANGE}
IDX = {1000: 0, 100: 1, 10: 2, 1: 3}


class G2Ep29(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 29
    EP_TITLE = "뛰어 세기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        for step, start, name in [(1000, 2000, "천의 자리"), (100, 5300, "백의 자리"), (10, 7240, "십의 자리"), (1, 4995, "일의 자리")]:
            self.jump(step, start, name)
        self.back()
        self.carry()
        self.qa("해 볼까요?", f"6150 — 6250 — 6350 — {o('□')} — {o('□')}", "몇씩 뛰어 세었을까요?",
                "해 볼까요? 6150, 6250, 6350 다음에 올 수 두 개는 무엇일까요? 몇씩 뛰어 세었는지도 말해 보세요.",
                f"100씩 → {g('6450')}, {g('6550')}", f"{g('6450')}, {g('6550')}", "백의 자리 숫자가 1씩 커지니까 100씩 뛰어 센 거예요. 6450, 6550이에요.", qsize=62)
        self.qa("해 볼까요? 2", f"8000에서 1000씩 거꾸로 세 번 뛰면?", "1000씩 거꾸로",
                "하나 더 해 볼까요? 8000에서 1000씩 거꾸로 세 번 뛰어 세면 어떤 수가 될까요?",
                f"7000 → 6000 → {g('5000')}", f"{g('5000')}", "1000씩 거꾸로 세면 천의 자리 숫자가 1씩 작아져요. 7000, 6000, 5000이에요.", qsize=62, last=True)
        self.closing(f"1000씩 뛰면 {b('천의 자리')}, 100씩 뛰면 {g('백의 자리')} 숫자가 1씩 커져요\n10씩, 1씩도 마찬가지예요",
                     next_preview="2학년 30화 · 네 자리 수의 크기 비교")
        self.wait(0.5)

    def jump(self, step, start, name):
        self.section(f"{step}씩 뛰어 세기")
        col = CL[step]
        vals = [start + step * k for k in range(5)]
        xs = [-5.0 + 2.5 * k for k in range(5)]
        y = 0.6
        ln = Line([-5.8, y, 0], [5.8, y, 0], color=INK, stroke_width=4)
        tk = VGroup(*[Line([x, y - 0.15, 0], [x, y + 0.15, 0], color=INK, stroke_width=4) for x in xs])
        labs = VGroup(*[T(str(v), 44, INK).move_to([x, y - 0.6, 0]) for v, x in zip(vals, xs)])
        self.say(f"{step}씩 뛰어 세기", f"{step}씩 뛰어 세면 " + ", ".join(str(v) for v in vals) + f". {name} 숫자가 1씩 커져요.")
        self.play(Create(ln), FadeIn(tk), FadeIn(labs[0]), run_time=0.5)
        from manim import ArcBetweenPoints
        for k in range(4):
            arc = ArcBetweenPoints([xs[k], y + 0.15, 0], [xs[k + 1], y + 0.15, 0], angle=-1.3, color=col, stroke_width=5)
            tag = T(f"+{step}", 30, col).move_to([(xs[k] + xs[k + 1]) / 2, y + 1.1, 0])
            self.play(Create(arc), FadeIn(tag), FadeIn(labs[k + 1]), run_time=0.4)
        for lb in labs:
            lb[IDX[step]].set_color(col)
        t = M(f"{name} 숫자가 1씩 커져요", 54).move_to([0, -1.5, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def back(self):
        self.section("거꾸로 뛰어 세기")
        t1 = M(f"5432 → 5422 → 5412 → 5402", 64).move_to([0, 1.2, 0])
        self.say("10씩 거꾸로", "거꾸로 뛰어 셀 수도 있어요. 5432에서 10씩 거꾸로 세면 5422, 5412, 5402. 십의 자리 숫자가 1씩 작아져요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"십의 자리 숫자가 {o('1씩 작아져요')}", 54).move_to([0, -0.2, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def carry(self):
        self.section("자리가 바뀌는 곳")
        t1 = M(f"3970 → 3980 → 3990 → {g('4000')}", 70).move_to([0, 1.2, 0])
        self.say("3990 다음은?", "10씩 뛰어 셀 때 3990 다음은 무엇일까요? 십의 자리가 10이 되면 백의 자리로, 백의 자리가 10이 되면 천의 자리로 올라가요. 4000이에요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"9999보다 1 큰 수는 {g('10000')} (만) — 3학년에서 배워요", 46).move_to([0, -0.4, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
