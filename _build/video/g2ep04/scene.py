"""「수학 원리 돋보기」 2학년 4화 — 뛰어 세기와 수의 순서 (2-1 1단원 세 자리 수 6차시, 화 코드 2-1-1-d)

수 배열표에서 수의 순서(오른쪽 1씩, 아래 10씩) → 수직선에서 100씩·10씩·1씩 뛰어 세기
→ 어느 자리 숫자가 바뀌나 → 999 다음은 1000(천) → 나만의 방법으로 뛰어 세기 / 해 볼까요 2문제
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
                    tens_ones, unit1)


def board(lo, cell=0.95):
    cells = VGroup()
    for k in range(30):
        v = lo + k
        r, c = divmod(k, 10)
        sq = Square(cell, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([c * cell, -r * cell, 0])
        cells.add(VGroup(sq, T(str(v), 34, INK).move_to(sq)))
    return cells




class G2Ep04(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 4
    EP_TITLE = "뛰어 세기와 수의 순서"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.table()
        self.jump(100, 200, "100씩", GREEN, "백의 자리 숫자가 1씩 커져요",
                  "100씩 뛰어 세면 200, 300, 400, 500, 600. 백의 자리 숫자가 1씩 커져요.")
        self.jump(10, 520, "10씩", BLUE, "십의 자리 숫자가 1씩 커져요",
                  "10씩 뛰어 세면 520, 530, 540, 550, 560. 십의 자리 숫자가 1씩 커져요.")
        self.jump(1, 995, "1씩", ORANGE, "일의 자리 숫자가 1씩 커져요",
                  "1씩 뛰어 세면 995, 996, 997, 998, 999. 일의 자리 숫자가 1씩 커져요.")
        self.thousand()
        self.qa("해 볼까요?", f"340 — 350 — 360 — {o('□')} — {o('□')}", "몇씩 뛰어 세었을까요?",
                "해 볼까요? 340, 350, 360 다음에 올 수 두 개는 무엇일까요? 몇씩 뛰어 세었는지도 말해 보세요.",
                f"10씩 → {g('370')}, {g('380')}", f"{g('370')}, {g('380')}", "십의 자리 숫자가 1씩 커지니까 10씩 뛰어 센 거예요. 370, 380이에요.", qsize=64)
        self.qa("해 볼까요? 2", f"715에서 100씩 거꾸로 세 번 뛰면?", "100씩 거꾸로",
                "하나 더 해 볼까요? 715에서 100씩 거꾸로 세 번 뛰어 세면 어떤 수가 될까요?",
                f"615 → 515 → {g('415')}", f"{g('415')}", "100씩 거꾸로 세면 백의 자리 숫자가 1씩 작아져요. 615, 515, 415예요.",
                qsize=62, last=True)
        self.closing(f"100씩 뛰면 {g('백의 자리')}, 10씩 뛰면 {b('십의 자리')} 숫자가 1씩 커져요\n999 다음 수는 1000, 천이에요",
                     next_preview="2학년 5화 · 세 자리 수의 크기 비교")
        self.wait(0.5)

    def table(self):
        self.section("수 배열표")
        bd = board(401).move_to([0, 1.2, 0])
        self.say("401부터 430까지", "401부터 430까지 수 배열표를 볼까요?")
        self.play(FadeIn(bd, lag_ratio=0.02), run_time=1.0)
        row = SurroundingRectangle(VGroup(*bd[0:10]), color=ORANGE, buff=0.03)
        col = SurroundingRectangle(VGroup(bd[2], bd[12], bd[22]), color=BLUE, buff=0.03)
        t1 = M(f"오른쪽으로 {o('1씩')}", 50).move_to([-2.6, -1.1, 0])
        t2 = M(f"아래로 {b('10씩')}", 50).move_to([2.6, -1.1, 0])
        self.say("오른쪽 1씩, 아래 10씩", "오른쪽으로 가면 1씩 커지고, 아래로 가면 10씩 커져요.")
        self.play(Create(row), FadeIn(t1), run_time=0.6)
        self.play(Create(col), FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def jump(self, step, start, name, col, rule, narr):
        self.section(f"{name} 뛰어 세기")
        vals = [start + step * k for k in range(5)]
        xs = [-5.0 + 2.5 * k for k in range(5)]
        y = 0.6
        ln = Line([-5.8, y, 0], [5.8, y, 0], color=INK, stroke_width=4)
        tk = VGroup(*[Line([x, y - 0.15, 0], [x, y + 0.15, 0], color=INK, stroke_width=4) for x in xs])
        labs = VGroup(*[T(str(v), 46, INK).move_to([x, y - 0.6, 0]) for v, x in zip(vals, xs)])
        self.say(f"{name} 뛰어 세기", narr)
        self.play(Create(ln), FadeIn(tk), FadeIn(labs[0]), run_time=0.6)
        from manim import ArcBetweenPoints
        for k in range(4):
            arc = ArcBetweenPoints([xs[k], y + 0.15, 0], [xs[k + 1], y + 0.15, 0], angle=-1.3, color=col, stroke_width=5)
            tag = T(f"+{step}", 32, col).move_to([(xs[k] + xs[k + 1]) / 2, y + 1.1, 0])
            self.play(Create(arc), FadeIn(tag), FadeIn(labs[k + 1]), run_time=0.45)
        idx = {100: 0, 10: 1, 1: 2}[step]
        for lb in labs:
            lb[idx].set_color(col)
        t = M(rule, 54).move_to([0, -1.5, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def thousand(self):
        self.section("999 다음은?")
        t1 = M(f"999보다 1 큰 수 → {g('1000')}", 76).move_to([0, 1.2, 0])
        t2 = M(f"쓰기 {g('1000')} · 읽기 {g('천')}", 64).move_to([0, -0.1, 0])
        self.say(f"{g('1000')}, 천", "999보다 1 큰 수는 무엇일까요? 1000이라 쓰고 천이라고 읽어요.")
        self.play(FadeIn(t1), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"100이 {b('10')}개인 수도 1000", 54).move_to([0, -1.3, 0])
        self.say("100이 10개", "100이 10개인 수도 1000이에요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
