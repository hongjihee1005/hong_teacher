"""「수학 원리 돋보기」 1학년 12화 — 덧셈을 여러 방법으로 (1-1 3단원 덧셈과 뺄셈 6~7차시, 화 코드 1-1-3-d)

4 + 3을 세 가지로: 모두 세기 · 큰 수에서 이어 세기 · 모으기(그림) → 두 수를 바꾸어 더해도 합이 같아요(2 + 5 = 5 + 2)
→ 여러 가지 덧셈식 계산(손가락·연결 모형) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes, dot, dots, number_line
from conceptkit import pair_card

NATIVE = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"]


class G1Ep12(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 12
    EP_TITLE = "덧셈을 여러 방법으로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.all_count()
        self.count_on()
        self.gather()
        self.swap()
        self.many()
        self.practice()
        self.practice2()
        self.closing(f"덧셈은 {b('모두 세기')} · {b('이어 세기')} · {b('모으기')}로 할 수 있어요\n두 수를 바꾸어 더해도 합은 같아요: 2 + 5 = 5 + 2",
                     next_preview="1학년 13화 · 뺄셈은 언제 할까?")
        self.wait(0.5)

    def all_count(self):
        self.section("방법 1: 모두 세기")
        eq = T("4 + 3 = ?", 100, INK).move_to([0, 2.0, 0])
        ds = VGroup(*[dot(RED, 0.34) for _ in range(4)] + [dot(BLUE, 0.34) for _ in range(3)]).arrange(RIGHT, buff=0.35).move_to([0, 0.4, 0])
        self.say("4 + 3을 여러 방법으로", "4 더하기 3을 여러 가지 방법으로 계산해 볼까요? 먼저 구슬을 처음부터 모두 세어 봐요.")
        self.play(FadeIn(eq), FadeIn(ds), run_time=0.7)
        for k, d in enumerate(ds):
            n = T(NATIVE[k], 34, GREEN).next_to(d, DOWN, buff=0.2)
            self.play(Indicate(d, scale_factor=1.25), FadeIn(n), run_time=0.35)
        t = M(f"하나부터 일곱까지 → {g('7')}", 56).move_to([0, -1.6, 0])
        self.say(f"모두 세면 {g('7')}", "하나부터 일곱까지 모두 세었어요. 4 더하기 3은 7이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def count_on(self):
        self.section("방법 2: 이어 세기")
        eq = T("4 + 3 = ?", 100, INK).move_to([0, 2.0, 0])
        big4 = T("4", 110, RED).move_to([-3.8, 0.4, 0])
        bs = VGroup(*[dot(BLUE, 0.34) for _ in range(3)]).arrange(RIGHT, buff=0.7).move_to([0.6, 0.4, 0])
        self.say("4는 머리에 두고 이어 세요", "이번에는 4를 머리에 넣어 두고, 그다음부터 3번 이어 세어 볼까요?")
        self.play(FadeIn(eq), FadeIn(big4), FadeIn(bs), run_time=0.7)
        for k, d in enumerate(bs):
            n = T(NATIVE[4 + k], 40, BLUE).next_to(d, DOWN, buff=0.25)
            self.play(Indicate(d, scale_factor=1.25), FadeIn(n), run_time=0.5)
        t = M(f"넷 … 다섯, 여섯, 일곱 → {g('7')}", 56).move_to([0, -1.6, 0])
        self.say(f"다섯, 여섯, 일곱 → {g('7')}", "넷, 그다음 다섯, 여섯, 일곱. 처음부터 세지 않아도 빨리 구할 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def gather(self):
        self.section("방법 3: 모으기")
        card = pair_card("?", 4, 3, size=80).move_to([-2.8, 0.5, 0])
        t = M(f"4와 3을 모으면 {g('7')}\n4 + 3 = {g('7')}", 60).move_to([2.8, 0.5, 0])
        self.say("모으기로 생각해요", "모으기를 떠올려도 돼요. 4와 3을 모으면 7. 그래서 4 더하기 3은 7이에요.")
        self.play(FadeIn(card), run_time=0.6)
        self.play(card[2][1].animate.become(T("7", 80, GREEN).move_to(card[2][0])), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def swap(self):
        self.section("바꾸어 더하기")
        a = VGroup(cubes(2, RED, s=0.6), cubes(5, BLUE, s=0.6)).arrange(RIGHT, buff=0.1).move_to([-3.2, 1.0, 0])
        bb = VGroup(cubes(5, BLUE, s=0.6), cubes(2, RED, s=0.6)).arrange(RIGHT, buff=0.1).move_to([3.2, 1.0, 0])
        ea = T("2 + 5 = 7", 70, INK).next_to(a, DOWN, buff=0.5)
        eb = T("5 + 2 = 7", 70, INK).next_to(bb, DOWN, buff=0.5)
        self.say("2 + 5와 5 + 2", "연결 모형을 볼까요? 빨강 2개와 파랑 5개를 이으면 7개. 순서를 바꾸어 파랑 5개와 빨강 2개를 이어도 7개예요.")
        self.play(FadeIn(a), FadeIn(ea), run_time=0.8)
        self.play(FadeIn(bb), FadeIn(eb), run_time=0.8)
        t = M(f"두 수를 {b('바꾸어 더해도')} 합은 {g('같아요')}", 56).move_to([0, -1.7, 0])
        self.say(f"바꾸어 더해도 합은 같아요", "두 수의 순서를 바꾸어 더해도 합은 같아요. 그러니 큰 수에서 이어 세면 더 편해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def many(self):
        self.section("여러 가지 덧셈")
        eqs = VGroup(*[M(f"{a} + {c} = {g(str(a + c))}", 64) for a, c in [(1, 6), (5, 3), (2, 4), (6, 3)]]).arrange_in_grid(rows=2, buff=(1.6, 0.6)).move_to([0, 0.4, 0])
        self.say("여러 가지 덧셈을 해 봐요", "여러 가지 덧셈을 해 볼까요? 편한 방법으로 계산해 보세요.")
        for e in eqs:
            self.play(FadeIn(e, shift=UP * 0.2), run_time=0.6)
        self.say("1 + 6은 6에서 이어 세면 쉬워요", "1 더하기 6은 순서를 바꾸어 6에서 하나 이어 세면 7, 5 더하기 3은 8, 2 더하기 4는 6, 6 더하기 3은 9예요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("6 + 2 = ?", 110, INK).move_to([0, 1.0, 0])
        q2 = M("이어 세기로 계산해 보세요", 54).move_to([0, -0.4, 0])
        self.say("6 + 2를 이어 세기로", "해 볼까요? 6 더하기 2를 이어 세기로 계산해 보세요.")
        self.play(FadeIn(q), FadeIn(q2), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"여섯 … 일곱, 여덟 → {g('8')}", 60).move_to([0, -1.6, 0])
        self.say(f"{g('8')}", "여섯에서 이어 세면 일곱, 여덟. 6 더하기 2는 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"3 + 5 = 8 이에요.  5 + 3 = {o('□')}", 80).move_to([0, 1.0, 0])
        self.say("5 + 3은?", "하나 더 해 볼까요? 3 더하기 5는 8이에요. 그러면 5 더하기 3은 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"바꾸어 더해도 합은 같아요 → {g('8')}", 60).move_to([0, -1.2, 0])
        self.say(f"{g('8')}", "두 수를 바꾸어 더해도 합은 같으니까 5 더하기 3도 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
