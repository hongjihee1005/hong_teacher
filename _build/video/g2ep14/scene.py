"""「수학 원리 돋보기」 2학년 14화 — 세 수의 계산 (2-1 3단원 덧셈과 뺄셈 10차시, 화 코드 2-1-3-f)

버스 이야기를 한 식으로(23 − 8 + 15) → 앞에서부터 차례로 계산 → 세 수의 덧셈(18 + 25 + 9)
→ 순서를 바꾸면 안 되는 까닭(45 − 12 + 8) / 해 볼까요 2문제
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


def bus(n_txt, col=YELLOW):
    body = RoundedRectangle(width=3.2, height=1.4, corner_radius=0.25, fill_color=col, fill_opacity=1, stroke_color=INK, stroke_width=4)
    wins = VGroup(*[Square(0.4, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2) for _ in range(5)]).arrange(RIGHT, buff=0.12).move_to(body).shift(UP * 0.2)
    wh = VGroup(*[Circle(radius=0.2, fill_color=INK, fill_opacity=1, stroke_width=0).move_to(body.get_bottom() + RIGHT * dx) for dx in (-0.9, 0.9)])
    return VGroup(body, wins, wh, T(n_txt, 36, INK).next_to(body, UP, buff=0.15))


class G2Ep14(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 14
    EP_TITLE = "세 수의 계산"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.story()
        self.order()
        self.three_add()
        self.why_order()
        self.qa("해 볼까요?", "34 + 18 − 7 = ?", "34 + 18 − 7은?", "해 볼까요? 34 더하기 18 빼기 7은 얼마일까요?",
                f"34 + 18 = 52 → 52 − 7 = {g('45')}", f"{g('45')}", "앞에서부터 차례로 계산해요. 34 더하기 18은 52, 52 빼기 7은 45예요.", qsize=100)
        self.qa("해 볼까요? 2", "공책 50권 중에서 16권을 나누어 주고,\n또 9권을 나누어 주었어요. 남은 공책은?", "남은 공책은?",
                "하나 더 해 볼까요? 공책 50권 중에서 16권을 나누어 주고, 또 9권을 나누어 주었어요. 남은 공책은 몇 권일까요?",
                f"50 − 16 − 9 = 34 − 9 = {g('25')}", f"{g('25')}권", "한 식으로 쓰면 50 빼기 16 빼기 9. 50 빼기 16은 34, 34 빼기 9는 25. 25권이 남았어요.",
                qsize=52, asize=70, last=True)
        self.closing(f"세 수의 계산은 {b('앞에서부터 차례로')} 해요\n뺄셈이 섞이면 순서를 바꾸지 않아요",
                     next_preview="2학년 15화 · 덧셈식을 뺄셈식으로")
        self.wait(0.5)

    def story(self):
        self.section("이야기를 한 식으로")
        bs = bus("23명").move_to([-3.6, 1.0, 0])
        self.say("버스에 23명", "버스에 23명이 타고 있었어요. 정류장에서 8명이 내리고, 15명이 탔어요. 지금 버스에는 몇 명이 타고 있을까요?")
        self.play(FadeIn(bs), run_time=0.6)
        t1 = M(f"8명 {o('내림')} → − 8", 50).move_to([2.4, 1.6, 0])
        t2 = M(f"15명 {b('탐')} → + 15", 50).move_to([2.4, 0.6, 0])
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"23 {o('−')} 8 {b('+')} 15", 80).move_to([0, -1.2, 0])
        self.say("한 식으로", "내리는 것은 빼기, 타는 것은 더하기. 한 식으로 나타내면 23 빼기 8 더하기 15예요.")
        self.play(FadeIn(t3), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def order(self):
        self.section("앞에서부터 차례로")
        t = M("23 − 8 + 15", 90).move_to([0, 1.6, 0])
        self.play(FadeIn(t), run_time=0.4)
        s1 = M(f"23 − 8 = {o('15')}", 66).move_to([0, 0.3, 0])
        s2 = M(f"{o('15')} + 15 = {g('30')}", 66).move_to([0, -0.8, 0])
        self.say("앞의 두 수부터", "세 수의 계산은 앞에서부터 차례로 해요. 먼저 23 빼기 8은 15.")
        self.play(FadeIn(s1), run_time=0.5)
        self.say(f"{g('30')}명", "그 답 15에 15를 더하면 30. 버스에는 30명이 타고 있어요.")
        self.play(FadeIn(s2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three_add(self):
        self.section("세 수의 덧셈")
        t = M("18 + 25 + 9", 90).move_to([0, 1.6, 0])
        s1 = M(f"18 + 25 = {b('43')}", 64).move_to([0, 0.3, 0])
        s2 = M(f"{b('43')} + 9 = {g('52')}", 64).move_to([0, -0.8, 0])
        self.say("셋을 모두 더해요", "구슬을 18개, 25개, 9개 모았어요. 18 더하기 25는 43, 43 더하기 9는 52예요.")
        self.play(FadeIn(t), run_time=0.4)
        self.play(FadeIn(s1), run_time=0.5)
        self.play(FadeIn(s2), run_time=0.5)
        t3 = M("덧셈만 있을 때는 더하기 쉬운 수끼리 먼저 더해도 돼요", 42).move_to([0, -1.8, 0])
        self.say("덧셈만 있으면", "덧셈만 있을 때는 순서를 바꾸어 더하기 쉬운 수끼리 먼저 더해도 답이 같아요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def why_order(self):
        self.section("뺄셈이 있으면 차례대로")
        t1 = M(f"45 − 12 + 8: 33 + 8 = {g('41')}", 60).move_to([0, 1.3, 0])
        t2 = M(f"12 + 8을 먼저 하면: 45 − 20 = {o('25')}", 60).move_to([0, 0.1, 0])
        self.say("순서를 바꾸면?", "45 빼기 12 더하기 8을 앞에서부터 하면 33 더하기 8은 41이에요. 그런데 12 더하기 8을 먼저 하면 25가 나와요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        cr = Cross(t2, stroke_color=RED, stroke_width=6)
        t3 = M("답이 달라져요 → 앞에서부터 차례로!", 54).move_to([0, -1.2, 0])
        self.say("앞에서부터", "답이 달라졌어요. 뺄셈이 섞여 있으면 꼭 앞에서부터 차례로 계산해요.")
        self.play(Create(cr), FadeIn(t3), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
