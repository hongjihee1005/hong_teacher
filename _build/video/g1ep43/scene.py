"""「수학 원리 돋보기」 1학년 43화 — 빼는 수가 1 커지면 차는? (1-2 4단원 덧셈과 뺄셈(2) 9~11차시, 화 코드 1-2-4-d)

15 − 6, 15 − 7, 15 − 8 → 빼는 수가 1씩 커지면 차는 1씩 작아져요 → 12 − 5, 13 − 5, 14 − 5 (빼어지는 수가 커지면 차도 커짐)
→ 차가 같은 식(13 − 4, 14 − 5, 15 − 6) → 합·차가 1씩 커지는 식 만들기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW


class G1Ep43(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 43
    EP_TITLE = "빼는 수가 1 커지면 차는?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.sub_grow()
        self.top_grow()
        self.same()
        self.make()
        self.practice()
        self.practice2()
        self.closing(f"빼는 수가 {o('1 커지면')} 차는 {o('1 작아지고')}\n빼어지는 수와 빼는 수가 함께 1 커지면 차는 같아요",
                     next_preview="1학년 44화 · 무늬에서 규칙 찾기")
        self.wait(0.5)

    def sub_grow(self):
        self.section("빼는 수가 1씩 커지면")
        rows = VGroup(*[M(f"15 − {o(str(c))} = {g(str(15 - c))}", 64) for c in (6, 7, 8)]).arrange(DOWN, buff=0.4).move_to([0, 0.6, 0])
        self.say("15 − 6, 15 − 7, 15 − 8", "15 빼기 6, 15 빼기 7, 15 빼기 8을 차례로 계산해 볼까요?")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.4)
        t = M(f"빼는 수가 {o('1씩 커지면')} 차는 {b('1씩 작아져요')}", 52).move_to([0, -1.7, 0])
        self.say("차는 1씩 작아져요", "9, 8, 7. 빼는 수가 1씩 커지면 남는 수, 차는 1씩 작아져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def top_grow(self):
        self.section("빼어지는 수가 1씩 커지면")
        rows = VGroup(*[M(f"{b(str(a))} − 5 = {g(str(a - 5))}", 64) for a in (12, 13, 14)]).arrange(DOWN, buff=0.4).move_to([0, 0.6, 0])
        self.say("12 − 5, 13 − 5, 14 − 5", "이번에는 빼어지는 수가 커져요. 12 빼기 5, 13 빼기 5, 14 빼기 5.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.4)
        t = M(f"빼어지는 수가 {b('1씩 커지면')} 차도 {g('1씩 커져요')}", 52).move_to([0, -1.7, 0])
        self.say("차도 1씩 커져요", "7, 8, 9. 빼어지는 수가 1씩 커지면 차도 1씩 커져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def same(self):
        self.section("차가 같은 식")
        rows = VGroup(*[M(f"{b(str(9 + k))} − {o(str(k))} = {g('9')}", 64) for k in (4, 5, 6)]).arrange(DOWN, buff=0.4).move_to([0, 0.6, 0])
        self.say("13 − 4, 14 − 5, 15 − 6", "13 빼기 4, 14 빼기 5, 15 빼기 6. 모두 9예요.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.4)
        t = M(f"두 수가 {b('함께 1씩')} 커지면 차는 {g('같아요')}", 54).move_to([0, -1.7, 0])
        self.say("함께 커지면 차는 같아요", "빼어지는 수와 빼는 수가 함께 1씩 커지면 차는 그대로예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def make(self):
        self.section("규칙 있게 식 만들기")
        left = VGroup(T("합이 1씩 커지게", 40, SOFT), *[M(f"6 + {c} = {g(str(6 + c))}", 52) for c in (5, 6, 7, 8)]).arrange(DOWN, buff=0.22).move_to([-3.2, 0.4, 0])
        right = VGroup(T("차가 1씩 커지게", 40, SOFT), *[M(f"{a} − 7 = {g(str(a - 7))}", 52) for a in (11, 12, 13, 14)]).arrange(DOWN, buff=0.22).move_to([3.2, 0.4, 0])
        self.say("합과 차가 1씩 커지는 식", "규칙을 이용해 식을 만들어 볼까요? 더하는 수를 1씩 키우면 합이 1씩 커지고, 빼어지는 수를 1씩 키우면 차가 1씩 커져요.")
        self.play(FadeIn(left, lag_ratio=0.15), run_time=1.2)
        self.play(FadeIn(right, lag_ratio=0.15), run_time=1.2)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"17 − 8 = 9 이면 17 − 9 = {o('□')}", 80).move_to([0, 1.0, 0])
        self.say("17 − 9는?", "해 볼까요? 17 빼기 8은 9예요. 그러면 17 빼기 9는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"빼는 수가 1 커졌으니 차는 1 작아져요 → {g('8')}", 54).move_to([0, -1.0, 0])
        self.say(f"{g('8')}", "빼는 수가 8에서 9로 1 커졌으니 차는 9에서 1 작아진 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"11 − 3 과 차가 같은 식은?\n① 12 − 4   ② 12 − 3   ③ 11 − 4", 62).move_to([0, 1.0, 0])
        self.say("차가 같은 식은?", "하나 더 해 볼까요? 11 빼기 3과 차가 같은 식은 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"두 수가 함께 1 커진 {g('① 12 − 4')} (차 8)", 58).move_to([0, -1.2, 0])
        self.say(f"{g('1번')}", "1번 12 빼기 4예요. 두 수가 함께 1씩 커져서 차는 똑같이 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
