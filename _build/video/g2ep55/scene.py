"""「수학 원리 돋보기」 2학년 55화 — 쌓은 모양의 규칙 (2-2 6단원 규칙 찾기 4차시, 화 코드 2-2-6-b)

계단 모양 쌓기나무(1개, 3개, 6개 …) → 몇 개씩 늘어나는지 찾기
→ 옆으로 늘어나는 규칙(ㄴ자: 3, 5, 7) → 다음에 올 모양 쌓기 → 나만의 쌓기 규칙 / 해 볼까요 2문제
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


def icube(x, y, z, col="#F2C230", s=0.6):
    dx, dy = 0.45 * s, 0.3 * s
    ox = x * s + y * dx
    oy = z * s + y * dy
    f = Square(s, fill_color=col, fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([ox, oy, 0])
    top = poly([(ox - s / 2, oy + s / 2), (ox + s / 2, oy + s / 2), (ox + s / 2 + dx, oy + s / 2 + dy), (ox - s / 2 + dx, oy + s / 2 + dy)], col, 1, 3)
    side = poly([(ox + s / 2, oy - s / 2), (ox + s / 2 + dx, oy - s / 2 + dy), (ox + s / 2 + dx, oy + s / 2 + dy), (ox + s / 2, oy + s / 2)], col, 1, 3)
    side.set_sheen(-0.4, DOWN)
    return VGroup(side, top, f)


def stack(cells, s=0.6, col="#F2C230"):
    order = sorted(cells, key=lambda c: (-c[1], c[2], c[0]))
    return VGroup(*[icube(*c, col=col, s=s) for c in order])


def stairs(n, s=0.5):
    return stack([(x, 0, z) for x in range(n) for z in range(n - x)], s)


class G2Ep55(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 55
    EP_TITLE = "쌓은 모양의 규칙"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.lshape()
        self.stair()
        self.mine()
        self.qa("해 볼까요?", "쌓기나무가 2개, 4개, 6개, 8개로 늘어나요.\n다섯째 모양에는 몇 개가 필요할까요?", "다섯째는 몇 개?",
                "해 볼까요? 쌓기나무가 2개, 4개, 6개, 8개로 늘어나요. 다섯째 모양에는 몇 개가 필요할까요?",
                f"2개씩 늘어나요 → 8 + 2 = {g('10개')}", f"{g('10개')}", "2개씩 늘어나는 규칙이에요. 8에 2를 더해 10개가 필요해요.", qsize=50)
        self.qa("해 볼까요? 2", "1층에 3개, 2층에 2개, 3층에 1개를 쌓았어요.\n4층까지 쌓으려면 1층에 몇 개가 필요할까요?", "1층에 몇 개?",
                "하나 더 해 볼까요? 1층에 3개, 2층에 2개, 3층에 1개를 쌓은 계단 모양이에요. 4층짜리 계단을 만들려면 1층에 몇 개가 필요할까요?",
                f"층마다 1개씩 차이 → 1층 {g('4개')}", f"{g('4개')}", "위로 갈수록 한 개씩 줄어드는 계단이에요. 4층짜리면 4개, 3개, 2개, 1개. 1층에 4개가 필요해요.", qsize=48, last=True)
        self.closing(f"쌓은 모양의 규칙은 {b('몇 개씩 늘어나는지')} 찾아요\n규칙을 알면 다음 모양을 쌓을 수 있어요",
                     next_preview="2학년 56화 · 덧셈표·곱셈표의 규칙")
        self.wait(0.5)

    def lshape(self):
        self.section("옆과 위로 늘어나요")
        shapes = []
        for n in (1, 2, 3, 4):
            cells = [(x, 0, 0) for x in range(n)] + [(0, 0, z) for z in range(1, n)]
            shapes.append(stack(cells, 0.5))
        grp = VGroup(*shapes).arrange(RIGHT, buff=0.8, aligned_edge=DOWN).move_to([0, 1.0, 0])
        cnts = [1, 3, 5, 7]
        labs = VGroup(*[T(f"{c}개", 36, INK).move_to([grp[k].get_x(), -0.5, 0]) for k, c in enumerate(cnts)])
        self.say("ㄴ자 모양", "쌓기나무를 ㄴ자 모양으로 쌓았어요. 1개, 3개, 5개, 7개. 몇 개씩 늘어날까요?")
        self.play(LaggedStart(*[FadeIn(x) for x in grp], lag_ratio=0.3), FadeIn(labs), run_time=1.4)
        t = M(f"옆으로 1개, 위로 1개 → {o('2개씩')} 늘어나요", 52).move_to([0, -1.4, 0])
        self.say("2개씩", "다음 모양은 옆으로 하나, 위로 하나가 늘어나서 2개씩 많아져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def stair(self):
        self.section("계단 모양")
        grp = VGroup(*[stairs(n, 0.45) for n in (1, 2, 3)]).arrange(RIGHT, buff=0.8, aligned_edge=DOWN).move_to([-3.0, 1.0, 0])
        labs = VGroup(*[T(f"{c}개", 36, INK).move_to([grp[k].get_x(), -0.4, 0]) for k, c in enumerate((1, 3, 6))])
        self.say("계단", "계단 모양으로 쌓았어요. 1개, 3개, 6개. 이번에는 늘어나는 수가 달라져요.")
        self.play(LaggedStart(*[FadeIn(x) for x in grp], lag_ratio=0.3), FadeIn(labs), run_time=1.2)
        t = M(f"{o('+2')}, {o('+3')} … 다음은 {o('+4')}\n→ {g('10개')}", 48).move_to([3.4, 0.6, 0])
        self.say("2개, 3개, 4개", "2개 늘고, 3개 늘었어요. 다음에는 새 줄에 4개가 더해져 10개가 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def mine(self):
        self.section("나만의 쌓기 규칙")
        grp = VGroup(*[stack([(x, 0, 0) for x in range(n)] + [(x, 0, 1) for x in range(0, n, 2)], 0.45) for n in (1, 3, 5)]).arrange(RIGHT, buff=0.8, aligned_edge=DOWN).move_to([0, 1.0, 0])
        self.say("규칙을 만들어요", "나만의 규칙을 만들어 쌓고, 친구에게 설명해요. 예를 들어 1층은 2개씩 늘리고, 한 칸씩 건너 위에 하나씩 올리는 규칙이에요.")
        self.play(LaggedStart(*[FadeIn(x) for x in grp], lag_ratio=0.3), run_time=1.2)
        t = M("친구가 규칙을 찾아 다음 모양을 쌓아 봐요", 48).move_to([0, -1.0, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
