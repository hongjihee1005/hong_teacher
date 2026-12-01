"""「수학 원리 돋보기」 1학년 15화 — 0을 더하거나 빼면? (1-1 3단원 덧셈과 뺄셈 11차시, 화 코드 1-1-3-g)

빈 접시와 사과 3개 접시를 합치기(3 + 0, 0 + 3) → 어떤 수에 0을 더하면 그대로
→ 하나도 안 먹으면(4 − 0) · 모두 먹으면(4 − 4) → 0이 있는 문제 만들어 친구와 바꾸어 풀기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, dot, dots


def plate(w=2.6):
    return RoundedRectangle(width=w, height=1.1, corner_radius=0.5, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)


class G1Ep15(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 15
    EP_TITLE = "0을 더하거나 빼면?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.add_zero()
        self.zero_add()
        self.sub_zero()
        self.sub_all()
        self.make()
        self.practice()
        self.practice2()
        self.closing(f"{g('0')}을 더하거나 빼면 그 수 그대로\n어떤 수에서 그 수를 모두 빼면 {g('0')}",
                     next_preview="1학년 16화 · 답이 같은 덧셈식 찾기")
        self.wait(0.5)

    def add_zero(self):
        self.section("0을 더하면")
        p1 = plate().move_to([-3.4, 1.0, 0])
        p2 = plate().move_to([0.0, 1.0, 0])
        d1 = dots(3, RED, cols=3, step=0.6, r=0.25).move_to(p1)
        self.say("사과 3개와 빈 접시", "한 접시에는 사과 3개, 다른 접시에는 아무것도 없어요. 두 접시를 합치면 사과는 몇 개일까요?")
        self.play(FadeIn(p1), FadeIn(p2), FadeIn(d1), run_time=0.8)
        eq = M(f"3 + {g('0')} = 3", 100).move_to([0, -1.1, 0])
        self.say(f"3 + 0 = 3", "빈 접시는 0이에요. 3 더하기 0은 3. 0을 더해도 수가 늘지 않아요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def zero_add(self):
        self.section("0에 더하면")
        p1 = plate().move_to([-3.4, 1.0, 0])
        p2 = plate().move_to([0.0, 1.0, 0])
        d2 = dots(5, GREEN, cols=5, step=0.48, r=0.2).move_to(p2)
        self.say("빈 접시에 귤 5개를 더하면", "이번에는 빈 접시에 귤 5개를 담았어요.")
        self.play(FadeIn(p1), FadeIn(p2), FadeIn(d2), run_time=0.8)
        eq = M(f"{g('0')} + 5 = 5", 100).move_to([0, -1.1, 0])
        self.say("0 + 5 = 5", "0 더하기 5는 5. 0에 어떤 수를 더하면 그 수가 그대로 나와요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def sub_zero(self):
        self.section("0을 빼면")
        ds = dots(4, RED, cols=4, step=0.8, r=0.32).move_to([0, 1.3, 0])
        self.say("쿠키 4개, 하나도 안 먹으면?", "쿠키가 4개 있어요. 하나도 먹지 않으면 몇 개가 남을까요?")
        self.play(FadeIn(ds), run_time=0.6)
        eq = M(f"4 − {g('0')} = 4", 100).move_to([0, -0.8, 0])
        self.say("4 − 0 = 4", "하나도 빼지 않았으니 4개 그대로예요. 4 빼기 0은 4.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def sub_all(self):
        self.section("모두 빼면")
        ds = dots(4, RED, cols=4, step=0.8, r=0.32).move_to([0, 1.3, 0])
        self.say("쿠키 4개를 모두 먹으면?", "이번에는 쿠키 4개를 모두 먹었어요. 몇 개가 남을까요?")
        self.play(FadeIn(ds), run_time=0.5)
        cr = VGroup(*[Cross(d, stroke_color=INK, stroke_width=5).scale(0.85) for d in ds])
        self.play(LaggedStart(*[Create(c) for c in cr], lag_ratio=0.2), run_time=0.9)
        eq = M(f"4 − 4 = {g('0')}", 100).move_to([0, -0.8, 0])
        self.say(f"4 − 4 = {g('0')}", "모두 먹어서 하나도 남지 않았어요. 4 빼기 4는 0. 어떤 수에서 그 수를 모두 빼면 0이에요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def make(self):
        self.section("0이 있는 문제 만들기")
        q1 = M(f"연필 6자루가 있어요. 친구에게 {g('0')}자루를 주면?", 50).move_to([0, 1.4, 0])
        a1 = M(f"6 − 0 = {g('6')}", 70).move_to([0, 0.5, 0])
        q2 = M(f"내 사탕 0개, 언니가 2개를 주면?", 50).move_to([0, -0.6, 0])
        a2 = M(f"0 + 2 = {g('2')}", 70).move_to([0, -1.5, 0])
        self.say("0이 있는 문제를 만들어요", "0이 있는 덧셈과 뺄셈 문제를 만들어 친구와 바꾸어 풀어 볼까요?")
        self.play(FadeIn(q1), run_time=0.5)
        self.wait(1.0)
        self.say("6 − 0 = 6", "연필 6자루가 있는데 친구에게 0자루를 주면, 6 빼기 0은 6.")
        self.play(FadeIn(a1), run_time=0.5)
        self.play(FadeIn(q2), run_time=0.5)
        self.wait(1.0)
        self.say("0 + 2 = 2", "내 사탕은 0개인데 언니가 2개를 주면, 0 더하기 2는 2. 여러분도 만들어 보세요.")
        self.play(FadeIn(a2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        qs = VGroup(*[M(t, 78) for t in [f"7 + 0 = {o('□')}", f"0 + 9 = {o('□')}"]]).arrange(RIGHT, buff=1.6).move_to([0, 0.9, 0])
        self.say("□에 알맞은 수는?", "해 볼까요? 네모에 알맞은 수를 구해 보세요. 7 더하기 0, 0 더하기 9.")
        self.play(FadeIn(qs), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('7')}  ·  {g('9')}   (0을 더하면 그대로)", 60).move_to([0, -1.2, 0])
        self.say(f"{g('7')}, {g('9')}", "7 더하기 0은 7, 0 더하기 9는 9예요. 0을 더하면 그 수 그대로예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        qs = VGroup(*[M(t, 78) for t in [f"5 − 5 = {o('□')}", f"8 − 0 = {o('□')}"]]).arrange(RIGHT, buff=1.6).move_to([0, 0.9, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 5 빼기 5, 8 빼기 0.")
        self.play(FadeIn(qs), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('0')}  ·  {g('8')}", 72).move_to([0, -1.2, 0])
        self.say(f"{g('0')}, {g('8')}", "5에서 5를 모두 빼면 0, 8에서 0을 빼면 8 그대로예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
