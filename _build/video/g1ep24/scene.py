"""「수학 원리 돋보기」 1학년 24화 — 몇십몇 (1-1 5단원 50까지의 수 7차시, 화 코드 1-1-5-d)

10개씩 묶음 3개와 낱개 4개 → 34(삼십사, 서른넷) → 묶음 수는 앞(십의 자리), 낱개 수는 뒤
→ 여러 몇십몇 쓰고 읽기(27, 41, 45) → 주변에서 50까지의 수 찾기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, tens_ones


class G1Ep24(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 24
    EP_TITLE = "몇십몇"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.thirty_four()
        self.places()
        self.more()
        self.around()
        self.practice()
        self.practice2()
        self.closing(f"몇십몇: 앞의 수는 {b('10개씩 묶음')}, 뒤의 수는 {o('낱개')}\n34 → 삼십사, 서른넷",
                     next_preview="1학년 25화 · 50까지 수의 순서")
        self.wait(0.5)

    def thirty_four(self):
        self.section("묶음과 낱개로 세기")
        grp = tens_ones(3, 4, h=2.4).move_to([-2.4, 0.7, 0])
        self.say("모두 몇 개일까요?", "10개씩 묶음과 낱개가 있어요. 모두 몇 개일까요?")
        self.play(FadeIn(grp[0], lag_ratio=0.3), run_time=0.8)
        self.play(FadeIn(grp[1], lag_ratio=0.2), run_time=0.6)
        t1 = M(f"10, 20, {b('30')} … 31, 32, 33, {g('34')}", 54).move_to([2.8, 1.2, 0])
        self.say("10씩 세고 이어서 하나씩", "묶음은 10씩 세어요. 10, 20, 30. 이어서 낱개를 하나씩 31, 32, 33, 34.")
        self.play(FadeIn(t1), run_time=0.6)
        n = T("34", 140, GREEN).move_to([2.8, -0.3, 0])
        r = M(f"{b('삼십사')}, {o('서른넷')}", 56).next_to(n, DOWN, buff=0.2)
        self.say(f"{g('34')}: 삼십사, 서른넷", "모두 34개예요. 삼십사 또는 서른넷이라고 읽어요.")
        self.play(Write(n), FadeIn(r), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def places(self):
        self.section("앞의 수와 뒤의 수")
        n = VGroup(T("3", 180, BLUE), T("4", 180, ORANGE)).arrange(RIGHT, buff=0.1).move_to([0, 1.0, 0])
        l1 = M(f"10개씩 묶음 {b('3개')}", 46).next_to(n[0], DOWN, buff=0.4).shift(LEFT * 1.4)
        l2 = M(f"낱개 {o('4개')}", 46).next_to(n[1], DOWN, buff=0.4).shift(RIGHT * 1.2)
        self.say("앞은 묶음, 뒤는 낱개", "34에서 앞의 3은 10개씩 묶음이 3개라는 뜻이고, 뒤의 4는 낱개가 4개라는 뜻이에요.")
        self.play(FadeIn(n), run_time=0.5)
        self.play(FadeIn(l1), Indicate(n[0], color=BLUE), run_time=0.6)
        self.play(FadeIn(l2), Indicate(n[1], color=ORANGE), run_time=0.6)
        t = M(f"같은 3이라도 앞에 있으면 {b('30')}을 나타내요", 50).move_to([0, -1.6, 0])
        self.say("자리에 따라 뜻이 달라요", "같은 숫자라도 앞에 있으면 10개씩 묶음의 수, 뒤에 있으면 낱개의 수를 나타내요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def more(self):
        self.section("여러 몇십몇")
        items = [(2, 7, "이십칠", "스물일곱"), (4, 1, "사십일", "마흔하나"), (4, 5, "사십오", "마흔다섯")]
        cols = VGroup()
        for t_, o_, r1, r2 in items:
            cols.add(VGroup(tens_ones(t_, o_, h=1.4).scale(0.8), T(str(t_ * 10 + o_), 70, GREEN), T(r1, 34, BLUE), T(r2, 34, ORANGE)).arrange(DOWN, buff=0.18))
        cols.arrange(RIGHT, buff=1.0, aligned_edge=DOWN).move_to([0, 0.3, 0])
        self.say("27, 41, 45", "다른 수도 볼까요? 묶음 2개와 낱개 7개는 27, 이십칠, 스물일곱. 묶음 4개와 낱개 1개는 41, 사십일, 마흔하나. 묶음 4개와 낱개 5개는 45, 사십오, 마흔다섯.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.5), run_time=2.4)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def around(self):
        self.section("주변의 수")
        signs = VGroup()
        for txt, sub in [("23", "번 버스"), ("12", "월 달력"), ("35", "쪽 책")]:
            r = RoundedRectangle(width=3.2, height=2.0, corner_radius=0.25, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)
            signs.add(VGroup(r, VGroup(T(txt, 80, BLUE), T(sub, 36, INK)).arrange(RIGHT, buff=0.15).move_to(r)))
        signs.arrange(RIGHT, buff=0.6).move_to([0, 0.6, 0])
        self.say("주변에서 50까지의 수를 찾아요", "우리 주변에서도 50까지의 수를 찾을 수 있어요. 23번 버스, 12월 달력, 책 35쪽.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in signs], lag_ratio=0.3), run_time=1.2)
        t = M(f"23은 {b('이십삼')}번 버스, 35는 {b('삼십오')} 쪽으로 읽어요", 48).move_to([0, -1.6, 0])
        self.say("번호와 쪽수는 이십삼, 삼십오", "번호나 쪽수를 읽을 때는 이십삼 번, 삼십오 쪽처럼 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        grp = tens_ones(2, 9, h=2.0).move_to([0, 1.2, 0])
        q = M(f"모두 몇 개일까요?", 60).move_to([0, -0.6, 0])
        self.say("모두 몇 개?", "해 볼까요? 10개씩 묶음과 낱개를 세어 모두 몇 개인지 말해 보세요.")
        self.play(FadeIn(grp), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 2개, 낱개 9개 → {g('29')} (이십구, 스물아홉)", 54).move_to([0, -1.7, 0])
        self.say(f"{g('29')}", "10개씩 묶음 2개와 낱개 9개, 29예요. 이십구 또는 스물아홉이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{g('43')}은 10개씩 묶음 {o('□')}개와 낱개 {o('□')}개", 66).move_to([0, 1.0, 0])
        self.say("43은 묶음 몇 개, 낱개 몇 개?", "하나 더 해 볼까요? 43은 10개씩 묶음 몇 개와 낱개 몇 개일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 {b('4')}개와 낱개 {o('3')}개", 64).move_to([0, -1.0, 0])
        self.say("묶음 4개, 낱개 3개", "앞의 4는 10개씩 묶음 4개, 뒤의 3은 낱개 3개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
