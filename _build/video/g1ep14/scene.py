"""「수학 원리 돋보기」 1학년 14화 — 뺄셈을 여러 방법으로 (1-1 3단원 덧셈과 뺄셈 9~10차시, 화 코드 1-1-3-f)

7 − 3을 세 가지로: 지우고 남은 것 세기 · 거꾸로 세기 · 가르기(7은 3과 4) → 하나씩 짝 지어 견주기
→ 여러 가지 뺄셈식 계산 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes, dot, dots
from conceptkit import pair_card

NATIVE = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"]


class G1Ep14(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 14
    EP_TITLE = "뺄셈을 여러 방법으로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.cross_out()
        self.count_back()
        self.split()
        self.pair()
        self.many()
        self.practice()
        self.practice2()
        self.closing(f"뺄셈은 {o('지우고 세기')} · {o('거꾸로 세기')} · {o('가르기')}로 할 수 있어요\n견줄 때는 하나씩 짝 지어 남은 것을 세요",
                     next_preview="1학년 15화 · 0을 더하거나 빼면?")
        self.wait(0.5)

    def cross_out(self):
        self.section("방법 1: 지우고 남은 것 세기")
        eq = T("7 − 3 = ?", 100, INK).move_to([0, 2.0, 0])
        ds = VGroup(*[dot(RED, 0.34) for _ in range(7)]).arrange(RIGHT, buff=0.35).move_to([0, 0.5, 0])
        self.say("7 − 3을 여러 방법으로", "7 빼기 3을 여러 가지 방법으로 계산해 볼까요? 먼저 구슬 7개 중에서 3개를 지워요.")
        self.play(FadeIn(eq), FadeIn(ds), run_time=0.7)
        cr = VGroup(*[Cross(ds[k], stroke_color=INK, stroke_width=5).scale(0.85) for k in (4, 5, 6)])
        self.play(LaggedStart(*[Create(c) for c in cr], lag_ratio=0.3), run_time=0.9)
        for k in range(4):
            n = T(NATIVE[k], 34, GREEN).next_to(ds[k], DOWN, buff=0.2)
            self.play(FadeIn(n), Indicate(ds[k], scale_factor=1.2), run_time=0.35)
        t = M(f"남은 구슬 → {g('4')}", 56).move_to([0, -1.6, 0])
        self.say(f"남은 것은 {g('4')}개", "지우지 않은 구슬을 세면 하나, 둘, 셋, 넷. 7 빼기 3은 4예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def count_back(self):
        self.section("방법 2: 거꾸로 세기")
        nums = VGroup(*[T(str(k), 76, INK) for k in range(0, 10)]).arrange(RIGHT, buff=0.55).move_to([0, 0.6, 0])
        self.say("7에서 3번 거꾸로 세요", "7에서 거꾸로 3번 세어 볼까요?")
        self.play(FadeIn(nums), run_time=0.5)
        self.play(nums[7].animate.set_color(RED).scale(1.15), run_time=0.4)
        for k, v in enumerate([6, 5, 4]):
            self.play(nums[v].animate.set_color(ORANGE), Indicate(nums[v], color=ORANGE, scale_factor=1.3), run_time=0.5)
        t = M(f"7 … 6, 5, {g('4')}", 60).move_to([0, -1.4, 0])
        self.say(f"6, 5, 4 → {g('4')}", "일곱에서 거꾸로 여섯, 다섯, 넷. 7 빼기 3은 4예요.")
        self.play(FadeIn(t), nums[4].animate.set_color(GREEN), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("방법 3: 가르기")
        card = pair_card(7, 3, "?", size=80).move_to([-3.4, 0.5, 0])
        t = M(f"7은 3과 {g('4')}로 가를 수 있어요\n7 − 3 = {g('4')}", 48).move_to([2.3, 0.5, 0])
        self.say("가르기로 생각해요", "가르기를 떠올려도 돼요. 7은 3과 4로 가를 수 있으니까, 7 빼기 3은 4예요.")
        self.play(FadeIn(card), run_time=0.6)
        self.play(card[4][1].animate.become(T("4", 80, GREEN).move_to(card[4][0])), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def pair(self):
        self.section("짝 지어 견주기")
        a = cubes(7, BLUE, s=0.6).move_to([0.5, 1.3, 0])
        bb = cubes(3, ORANGE, s=0.6)
        bb.align_to(a, LEFT).set_y(0.0)
        self.say("파랑 7개와 주황 3개 견주기", "파란 모형 7개와 주황 모형 3개를 나란히 놓고 견주어 볼까요?")
        self.play(FadeIn(a), FadeIn(bb), run_time=0.7)
        extra = SurroundingRectangle(VGroup(*a[3:]), color=GREEN, buff=0.1)
        t = M(f"파랑이 {g('4개')} 더 많아요 → 7 − 3 = {g('4')}", 54).move_to([0, -1.5, 0])
        self.say(f"{g('4개')} 더 많아요", "짝이 없는 파란 모형이 4개예요. 파랑이 4개 더 많아요. 이것도 7 빼기 3은 4예요.")
        self.play(Create(extra), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def many(self):
        self.section("여러 가지 뺄셈")
        eqs = VGroup(*[M(f"{a} − {c} = {g(str(a - c))}", 64) for a, c in [(9, 1), (6, 4), (8, 5), (5, 2)]]).arrange_in_grid(rows=2, buff=(1.6, 0.6)).move_to([0, 0.4, 0])
        self.say("여러 가지 뺄셈을 해 봐요", "여러 가지 뺄셈을 해 볼까요? 편한 방법으로 계산해 보세요.")
        for e in eqs:
            self.play(FadeIn(e, shift=UP * 0.2), run_time=0.6)
        self.say("1을 빼면 거꾸로 하나", "9 빼기 1은 거꾸로 하나 세면 8, 6 빼기 4는 2, 8 빼기 5는 3, 5 빼기 2는 3이에요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("9 − 2 = ?", 110, INK).move_to([0, 1.0, 0])
        q2 = M("거꾸로 세기로 계산해 보세요", 54).move_to([0, -0.4, 0])
        self.say("9 − 2를 거꾸로 세기로", "해 볼까요? 9 빼기 2를 거꾸로 세기로 계산해 보세요.")
        self.play(FadeIn(q), FadeIn(q2), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"아홉 … 여덟, 일곱 → {g('7')}", 60).move_to([0, -1.6, 0])
        self.say(f"{g('7')}", "아홉에서 거꾸로 여덟, 일곱. 9 빼기 2는 7이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        a1 = cubes(6, BLUE, s=0.6).move_to([0, 1.6, 0])
        a2 = cubes(2, ORANGE, s=0.6)
        a2.align_to(a1, LEFT).set_y(0.6)
        q = M(f"파랑은 주황보다 몇 개 더 많을까요?", 54).move_to([0, -0.6, 0])
        self.say("몇 개 더 많을까요?", "하나 더 해 볼까요? 파란 모형 6개와 주황 모형 2개. 파랑은 주황보다 몇 개 더 많을까요?")
        self.play(FadeIn(a1), FadeIn(a2), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"6 − 2 = {g('4')} → {g('4개')} 더 많아요", 60).move_to([0, -1.8, 0])
        self.say(f"{g('4개')}", "짝 지어 보면 파랑이 4개 남아요. 6 빼기 2는 4, 파랑이 4개 더 많아요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
