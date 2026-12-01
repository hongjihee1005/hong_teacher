"""「수학 원리 돋보기」 1학년 42화 — (십몇) − (몇) = (몇) (1-2 4단원 덧셈과 뺄셈(2) 6~8차시, 화 코드 1-2-4-c)

13 − 5: 덜어 내는 상황·견주는 상황 → 거꾸로 세기 → 방법 ① 10에서 빼기(13을 10과 3으로, 10 − 5 = 5, 5 + 3 = 8)
→ 방법 ② 낱개부터 빼기(5를 3과 2로, 13 − 3 = 10, 10 − 2 = 8) → (십몇) − (몇) = (십) 먼저(15 − 5 = 10) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dots, ten_frame
from conceptkit import pair_card


def thirteen(cell=0.7):
    f = ten_frame(10, colors=[RED] * 10, cell=cell)
    ones = dots(3, RED, cols=3, step=cell, r=cell * 0.33).next_to(f, RIGHT, buff=0.5).align_to(f, UP)
    return VGroup(f, ones)


class G1Ep42(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 42
    EP_TITLE = "(십몇) − (몇) = (몇)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.ten_first()
        self.ones_first()
        self.to_ten()
        self.practice()
        self.practice2()
        self.closing(f"13 − 5: {b('10에서 먼저 빼거나')}, {o('낱개부터 빼서')} 10을 만들어요\n10 − 5 = 5, 5 + 3 = 8 · 13 − 3 = 10, 10 − 2 = 8",
                     next_preview="1학년 43화 · 빼는 수가 1 커지면 차는?")
        self.wait(0.5)

    def ten_first(self):
        self.section("방법 1: 10에서 빼기")
        grp = thirteen().move_to([-1.0, 1.2, 0])
        self.say("13 − 5", "사탕 13개 중에서 5개를 먹었어요. 남은 사탕은 몇 개일까요? 13 빼기 5를 계산해 볼까요?")
        self.play(FadeIn(grp), run_time=0.7)
        cr = VGroup(*[Cross(grp[0][1][k], stroke_color=INK, stroke_width=5).scale(0.8) for k in range(5)])
        self.say("10칸 틀에서 5개를 빼요", "꽉 찬 10칸 틀에서 5개를 빼 볼까요? 10 빼기 5는 5.")
        self.play(LaggedStart(*[Create(c) for c in cr], lag_ratio=0.2), run_time=1.0)
        card = pair_card(13, 10, 3, size=56).scale(0.65).move_to([-4.2, -1.3, 0])
        t = M(f"10 − 5 = {b('5')} → 5 + 3 = {g('8')}", 58).move_to([1.6, -1.3, 0])
        self.say(f"남은 5와 낱개 3 → {g('8')}", "13을 10과 3으로 갈라서, 10에서 5를 빼면 5, 남은 5와 낱개 3을 더하면 8이에요.")
        self.play(FadeIn(card), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def ones_first(self):
        self.section("방법 2: 낱개부터 빼기")
        grp = thirteen().move_to([-1.0, 1.2, 0])
        self.play(FadeIn(grp), run_time=0.5)
        cr1 = VGroup(*[Cross(grp[1][k], stroke_color=BLUE, stroke_width=5).scale(0.8) for k in range(3)])
        self.say("낱개 3개를 먼저 빼요", "이번에는 낱개 3개를 먼저 빼요. 13에서 3을 빼면 10.")
        self.play(LaggedStart(*[Create(c) for c in cr1], lag_ratio=0.2), run_time=0.8)
        cr2 = VGroup(*[Cross(grp[0][1][9 - k], stroke_color=ORANGE, stroke_width=5).scale(0.8) for k in range(2)])
        self.say("남은 2개를 10에서 빼요", "5를 3과 2로 갈랐으니, 남은 2를 10에서 빼면 8.")
        self.play(LaggedStart(*[Create(c) for c in cr2], lag_ratio=0.2), run_time=0.6)
        card = pair_card(5, 3, 2, size=56).scale(0.65).move_to([-4.2, -1.3, 0])
        t = M(f"13 − 3 = {b('10')} → 10 − 2 = {g('8')}", 58).move_to([1.6, -1.3, 0])
        self.play(FadeIn(card), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def to_ten(self):
        self.section("(십몇) − (몇) = 10")
        rows = VGroup(*[M(f"1{a} − {o(str(a))} = {g('10')}", 66) for a in (2, 5, 8)]).arrange(DOWN, buff=0.4).move_to([0, 0.6, 0])
        self.say("낱개만큼 빼면 10", "12 빼기 2, 15 빼기 5, 18 빼기 8. 낱개만큼 빼면 10이 남아요. 이것을 알면 뺄셈이 쉬워져요.")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.4)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("14 − 6 = ?", 110, INK).move_to([0, 1.0, 0])
        self.say("14 − 6은?", "해 볼까요? 14 빼기 6은 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"10 − 6 = 4 → 4 + 4 = {g('8')}", 64).move_to([0, -1.0, 0])
        self.say(f"{g('8')}", "14를 10과 4로 갈라 10에서 6을 빼면 4, 남은 4와 4를 더하면 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"딸기 16개 중 9개를 먹었어요. 남은 딸기는?", 58).move_to([0, 1.0, 0])
        self.say("남은 딸기는?", "하나 더 해 볼까요? 딸기 16개 중에서 9개를 먹었어요. 남은 딸기는 몇 개일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"16 − 9 → 10 − 9 = 1, 1 + 6 = {g('7')}", 60).move_to([0, -1.0, 0])
        self.say(f"{g('7')}개", "16 빼기 9. 10에서 9를 빼면 1, 1과 6을 더하면 7. 남은 딸기는 7개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
