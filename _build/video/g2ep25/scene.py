"""「수학 원리 돋보기」 2학년 25화 — 몇 배와 곱셈식 (2-1 6단원 곱셈 4~7차시, 화 코드 2-1-6-b)

2씩 4묶음 = 2의 4배 → 길이로 비교하는 배(파란 막대는 빨간 막대의 3배)
→ 2의 4배를 곱셈식으로 2 × 4 = 8(2 곱하기 4는 8) → 덧셈식과 곱셈식 → 여러 가지 곱셈식(12 = 2 × 6 = 3 × 4) / 해 볼까요 2문제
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


class G2Ep25(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 25
    EP_TITLE = "몇 배와 곱셈식"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.times()
        self.length()
        self.mult()
        self.add_vs()
        self.many()
        self.qa("해 볼까요?", "5의 3배를 곱셈식으로 나타내고\n계산해 보세요", "5의 3배는?",
                "해 볼까요? 5의 3배를 곱셈식으로 나타내고 계산해 보세요.",
                f"5 × 3 = {g('15')}", f"{g('15')}", "5의 3배는 5 곱하기 3. 5 더하기 5 더하기 5와 같으니까 15예요.", qsize=66, asize=80)
        self.qa("해 볼까요? 2", "연필이 한 상자에 6자루씩 4상자 있어요.\n곱셈식으로 나타내면?", "곱셈식으로",
                "하나 더 해 볼까요? 연필이 한 상자에 6자루씩 4상자 있어요. 연필의 수를 곱셈식으로 나타내 보세요.",
                f"6 × 4 = {g('24')}", f"{g('24')}자루", "6씩 4묶음이니까 6의 4배, 6 곱하기 4예요. 6, 12, 18, 24. 연필은 24자루예요.",
                qsize=56, asize=80, last=True)
        self.closing(f"2씩 4묶음은 {b('2의 4배')}, 곱셈식으로 {g('2 × 4 = 8')}\n2 곱하기 4는 8과 같습니다",
                     next_preview="2학년 26화 · 천은 어떤 수일까?")
        self.wait(0.5)

    def times(self):
        self.section("몇의 몇 배")
        grp = VGroup(*[VGroup(*[dot(BLUE, 0.26) for _ in range(2)]).arrange(RIGHT, buff=0.15) for _ in range(4)]).arrange(RIGHT, buff=0.7).move_to([0, 1.4, 0])
        boxes = VGroup(*[SurroundingRectangle(g_, color=GREEN, buff=0.1, corner_radius=0.12) for g_ in grp])
        self.say("2씩 4묶음", "구슬이 2씩 4묶음 있어요.")
        self.play(FadeIn(grp), Create(boxes), run_time=0.8)
        t = M(f"2씩 4묶음은 {b('2의 4배')}", 72).move_to([0, -0.2, 0])
        self.say("2의 4배", "2씩 4묶음을 2의 4배라고 해요. 2를 4번 모은 것이에요.")
        self.play(FadeIn(t), run_time=0.5)
        t2 = M(f"2의 4배는 {g('8')}", 60).move_to([0, -1.4, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def length(self):
        self.section("길이를 몇 배로 비교")
        r = bar(1.6, RED, 0.5).move_to([0, 1.5, 0]).align_to([-4.0, 0, 0], LEFT)
        bl = VGroup(*[bar(1.6, BLUE, 0.5) for _ in range(3)]).arrange(RIGHT, buff=0).move_to([0, 0.5, 0]).align_to([-4.0, 0, 0], LEFT)
        l1 = T("빨간 막대", 36, RED).next_to(r, RIGHT, buff=0.3)
        l2 = T("파란 막대", 36, BLUE).next_to(bl, RIGHT, buff=0.3)
        self.say("빨간 막대 3번", "파란 막대의 길이는 빨간 막대로 3번이에요.")
        self.play(FadeIn(r), FadeIn(l1), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(x) for x in bl], lag_ratio=0.3), FadeIn(l2), run_time=0.9)
        t = M(f"파란 막대는 빨간 막대의 {b('3배')}", 60).move_to([0, -1.1, 0])
        self.say("3배", "이럴 때 파란 막대의 길이는 빨간 막대 길이의 3배라고 해요. 몇 배로 길이를 비교할 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def mult(self):
        self.section("곱셈식으로 나타내기")
        t1 = M(f"2의 4배 → {b('2 × 4')}", 80).move_to([0, 1.5, 0])
        self.say("2 곱하기 4", "2의 4배를 2 곱하기 4라고 쓰고, 이렇게 기호 곱하기를 써요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"2 × 4 = {g('8')}", 100).move_to([0, 0.1, 0])
        t3 = M("읽기: 2 곱하기 4는 8과 같습니다", 50).move_to([0, -1.2, 0])
        self.say("곱셈식", "2 곱하기 4는 8. 이런 식을 곱셈식이라고 해요. 2 곱하기 4는 8과 같습니다라고 읽어요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def add_vs(self):
        self.section("덧셈식과 곱셈식")
        t1 = M("2 + 2 + 2 + 2 = 8", 76).move_to([0, 1.3, 0])
        t2 = M(f"{b('2 × 4')} = 8", 76).move_to([0, 0.0, 0])
        self.say("같은 수를 여러 번 더할 때", "2를 4번 더한 덧셈식 2 더하기 2 더하기 2 더하기 2는 8. 곱셈식으로는 2 곱하기 4는 8이에요.")
        self.play(FadeIn(t1), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.6)
        t3 = M(f"같은 수를 여러 번 더할 때 곱셈식이 {o('짧고 편리해요')}", 48).move_to([0, -1.3, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def many(self):
        self.section("여러 가지 곱셈식")
        ds = dots(12, ORANGE, cols=6, step=0.6, r=0.22).move_to([-3.2, 0.9, 0])
        self.say("12개를 여러 가지로", "구슬 12개를 여러 가지 곱셈식으로 나타낼 수 있어요.")
        self.play(FadeIn(ds), run_time=0.5)
        t = M(f"2 × 6 = 12\n3 × 4 = 12\n4 × 3 = 12\n6 × 2 = 12", 56).move_to([3.0, 0.8, 0])
        self.say("묶는 방법에 따라", "2씩 6묶음이면 2 곱하기 6, 3씩 4묶음이면 3 곱하기 4. 어떻게 묶느냐에 따라 곱셈식이 달라져도 모두 12예요.")
        self.play(FadeIn(t), run_time=0.7)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
