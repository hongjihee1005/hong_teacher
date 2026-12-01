"""「수학 원리 돋보기」 2학년 1화 — 99 다음은? 백 (2-1 1단원 세 자리 수 2차시, 화 코드 2-1-1-a)

90보다 큰 수 세기(91 … 99) → 99보다 1 큰 수, 10개씩 묶음 10개 = 100 → 백 쓰고 읽기
→ 여러 가지 방법으로 100 나타내기(10원 동전 10개, 50과 50, 수직선) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, YELLOW, flat100, stick10, tens_ones, unit1, number_line


def coin(v=10, r=0.42):
    c = Circle(radius=r, fill_color="#E9B949", fill_opacity=1, stroke_color=INK, stroke_width=3)
    return VGroup(c, T(str(v), int(r * 62), INK).move_to(c))


class G2Ep01(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 1
    EP_TITLE = "99 다음은? 백"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.over90()
        self.make100()
        self.write100()
        self.ways()
        self.practice()
        self.practice2()
        self.closing(f"99보다 1 큰 수를 {g('100')}이라 쓰고 {g('백')}이라고 읽어요\n100은 10이 10개인 수예요",
                     next_preview="2학년 2화 · 몇백")
        self.wait(0.5)

    def over90(self):
        self.section("90보다 큰 수")
        a = tens_ones(9, 0, h=1.9).move_to([-0.6, 1.0, 0])
        self.say("10개씩 묶음 9개", "구슬이 10개씩 묶음 9개 있어요. 90이에요. 여기에 하나씩 더해 볼까요?")
        self.play(FadeIn(a), run_time=0.6)
        nums = VGroup(*[T(str(v), 46, BLUE) for v in range(91, 100)]).arrange(RIGHT, buff=0.28).move_to([0, -1.3, 0])
        self.say("91, 92, … 99", "91, 92, 93, 94, 95, 96, 97, 98, 99. 하나씩 커져요.")
        self.play(LaggedStart(*[FadeIn(n, shift=UP * 0.2) for n in nums], lag_ratio=0.15), run_time=1.6)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def make100(self):
        self.section("99보다 1 큰 수")
        a = tens_ones(9, 9, h=1.9).move_to([0, 1.0, 0])
        la = T("99", 60, INK).next_to(a, LEFT, buff=0.5)
        self.say("99에 1을 더하면?", "99는 10개씩 묶음 9개와 낱개 9개예요. 여기에 낱개 하나를 더하면 어떻게 될까요?")
        self.play(FadeIn(a), FadeIn(la), run_time=0.6)
        one = unit1(RED, 0.3).next_to(a[1], RIGHT, buff=0.3)
        self.play(FadeIn(one, shift=LEFT * 0.3), run_time=0.5)
        box = SurroundingRectangle(VGroup(a[1], one), color=GREEN, buff=0.1)
        self.say("낱개 10개 → 10개씩 묶음 1개", "낱개가 10개가 되었어요. 낱개 10개는 10개씩 묶음 1개로 바꿀 수 있어요.")
        self.play(Create(box), run_time=0.5)
        new = stick10(BLUE, 0.3, 1.9).next_to(a[0], RIGHT, buff=0.18)
        self.play(FadeOut(VGroup(a[1], one, box)), FadeIn(new), run_time=0.8)
        t = M(f"10개씩 묶음 {b('10개')} → {g('100')}", 60).move_to([0, -1.4, 0])
        self.say(f"10이 10개면 {g('100')}", "10개씩 묶음이 10개가 되었어요. 이 수를 100이라고 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def write100(self):
        self.section("100 쓰고 읽기")
        n = T("100", 170, GREEN).move_to([-3.0, 0.7, 0])
        r = M(f"쓰기: {g('100')}\n읽기: {g('백')}", 64).move_to([3.0, 0.7, 0])
        self.say(f"100, {g('백')}", "100이라고 쓰고, 백이라고 읽어요.")
        self.play(FadeIn(n, scale=0.8), run_time=0.6)
        self.play(FadeIn(r), run_time=0.5)
        self.wait(0.8)
        fl = flat100(GREEN, 1.3).move_to([-3.0, 0.7, 0])
        t = M(f"백 모형 하나 = 10이 10개 = {g('100')}", 52).move_to([0, -1.5, 0])
        self.say("백 모형", "수 모형에서는 이렇게 생긴 백 모형 하나가 100이에요. 십 모형 10개를 붙인 것과 같아요.")
        self.play(Transform(n, fl), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ways(self):
        self.section("여러 가지로 100 나타내기")
        cs = VGroup(*[coin(10, 0.36) for _ in range(10)]).arrange_in_grid(rows=2, buff=0.12).move_to([-3.4, 1.2, 0])
        l1 = T("10원짜리 10개", 36, INK).next_to(cs, DOWN, buff=0.25)
        self.say("10원짜리 동전 10개", "100을 여러 가지 방법으로 나타내 볼까요? 10원짜리 동전 10개는 100원이에요.")
        self.play(FadeIn(cs, lag_ratio=0.08), FadeIn(l1), run_time=1.0)
        t2 = M(f"50 + 50 = {g('100')}\n90보다 {b('10')} 큰 수\n99보다 {o('1')} 큰 수", 50).move_to([3.0, 1.0, 0])
        self.say("여러 가지 말로", "50과 50을 더해도 100, 90보다 10 큰 수도 100, 99보다 1 큰 수도 100이에요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.4)
        nl = number_line(10, -5.5, 5.5, 0.4, 1, 30)
        for k, lab in enumerate(nl[2]):
            lab.become(T(str(k * 10), 30, SOFT).move_to(lab))
        self.say("수직선에서", "수직선에서 10씩 뛰어 세어도 90 다음에 100이 와요.")
        self.play(Create(nl[0]), FadeIn(nl[1]), FadeIn(nl[2]), run_time=0.8)
        self.play(Indicate(nl[2][9], color=BLUE), run_time=0.4)
        self.play(nl[2][10].animate.set_color(GREEN).scale(1.6), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"98, 99, {o('□')}", 100).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "해 볼까요? 98, 99 다음에 오는 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"99보다 1 큰 수 → {g('100')} (백)", 64).move_to([0, -1.0, 0])
        self.say(f"{g('100')}", "99보다 1 큰 수, 100이에요. 백이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"100은 10이 {o('□')}개인 수\n100은 80보다 {o('□')} 큰 수", 70).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 100은 10이 몇 개인 수일까요? 또 100은 80보다 얼마만큼 큰 수일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"10이 {g('10')}개 · 80보다 {g('20')} 큰 수", 62).move_to([0, -1.2, 0])
        self.say(f"{g('10')}, {g('20')}", "100은 10이 10개인 수예요. 80에서 90, 100으로 10씩 두 번 뛰니까 80보다 20 큰 수예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
