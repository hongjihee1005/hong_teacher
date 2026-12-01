"""「수학 원리 돋보기」 1학년 22화 — 십몇, 그리고 모으기·가르기 (1-1 5단원 50까지의 수 4~5차시, 화 코드 1-1-5-b)

10개씩 묶음 1개와 낱개 3개 → 13(십삼, 열셋) → 11~19 쓰고 읽기 → 십몇의 크기 비교(낱개가 많을수록 큼)
→ 그림 보고 모으기(9와 5 → 14: 10을 먼저 만들기) · 가르기(15 → 10과 5, 7과 8) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots, ten_frame
from conceptkit import pair_card

SINO = ["십일", "십이", "십삼", "십사", "십오", "십육", "십칠", "십팔", "십구"]
NATIVE = ["열하나", "열둘", "열셋", "열넷", "열다섯", "열여섯", "열일곱", "열여덟", "열아홉"]


def teen(n, cell=0.62):
    """10칸 틀 하나(가득) + 낱개 구슬(n-10)"""
    f = ten_frame(10, cell=cell)
    ones = dots(n - 10, ORANGE, cols=5, step=cell, r=cell * 0.33) if n > 10 else VGroup()
    if n > 10:
        ones.next_to(f, RIGHT, buff=0.5)
    return VGroup(f, ones)


class G1Ep22(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 22
    EP_TITLE = "십몇, 그리고 모으기·가르기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.thirteen()
        self.table()
        self.compare()
        self.gather()
        self.split()
        self.practice()
        self.practice2()
        self.closing(f"십몇은 {b('10개씩 묶음 1개')}와 {o('낱개 몇 개')}\n13 → 십삼, 열셋 · 9와 5를 모을 때는 10을 먼저 만들어요",
                     next_preview="1학년 23화 · 몇십: 20, 30, 40, 50")
        self.wait(0.5)

    def thirteen(self):
        self.section("10개씩 묶음과 낱개")
        grp = teen(13, 0.8).move_to([-1.0, 0.8, 0])
        self.say("구슬이 몇 개일까요?", "구슬이 몇 개일까요? 10칸 틀에 10개를 먼저 채우고, 남은 것은 낱개로 놓아 봐요.")
        self.play(FadeIn(grp[0]), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(d, scale=1.4) for d in grp[1]], lag_ratio=0.3), run_time=0.9)
        t = M(f"10개씩 묶음 {b('1개')}와 낱개 {o('3개')} → {g('13')}", 56).move_to([0, -1.4, 0])
        self.say(f"묶음 1개, 낱개 3개 → {g('13')}", "10개씩 묶음 1개와 낱개 3개는 13이에요. 십삼 또는 열셋이라고 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("11부터 19까지")
        rows = VGroup()
        for k in range(9):
            rows.add(VGroup(T(str(11 + k), 52, BLUE), T(SINO[k], 34, INK), T(NATIVE[k], 34, ORANGE)).arrange(DOWN, buff=0.12))
        rows.arrange(RIGHT, buff=0.42).move_to([0, 0.6, 0])
        self.say("11부터 19까지 쓰고 읽어요", "11부터 19까지 쓰고 읽어 볼까요? 십일, 열하나. 십이, 열둘 … 십구, 열아홉.")
        self.play(LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in rows], lag_ratio=0.15), run_time=2.2)
        t = M(f"앞의 {b('1')}은 10개씩 묶음 1개, 뒤의 수는 {o('낱개')}", 50).move_to([0, -1.6, 0])
        self.say("앞은 묶음, 뒤는 낱개", "십몇에서 앞의 1은 10개씩 묶음 1개, 뒤의 수는 낱개의 수를 나타내요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("십몇의 크기 비교")
        a = teen(14, 0.55).move_to([-3.4, 0.8, 0])
        c = teen(17, 0.55).move_to([3.2, 0.8, 0])
        la = T("14", 80, BLUE).next_to(a, DOWN, buff=0.3)
        lc = T("17", 80, ORANGE).next_to(c, DOWN, buff=0.3)
        self.say("14와 17, 어느 수가 더 클까요?", "14와 17을 견주어 볼까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t = M(f"묶음은 같고 낱개가 더 많은 {o('17')}이 더 커요", 52).move_to([0, -1.9, 0])
        self.say(f"낱개가 많은 {o('17')}이 커요", "10개씩 묶음은 둘 다 1개로 같아요. 낱개는 4개와 7개. 낱개가 더 많은 17이 더 커요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def gather(self):
        self.section("모으기: 9와 5")
        f = ten_frame(9, cell=0.7).move_to([-3.8, 1.0, 0])
        five = dots(5, BLUE, cols=5, step=0.6, r=0.23).move_to([1.6, 1.0, 0])
        self.say("9와 5를 모으면?", "구슬 9개와 5개를 모으면 몇 개일까요? 10을 먼저 만들면 쉬워요.")
        self.play(FadeIn(f), FadeIn(five), run_time=0.7)
        self.play(five[0].animate.move_to(f[0][9]), run_time=0.7)
        t1 = M(f"5에서 1을 옮겨 {g('10')}을 만들면 낱개 {o('4')}", 48).move_to([0, -0.5, 0])
        self.say(f"10 만들고 낱개 4", "5에서 1을 옮겨 10칸을 채웠어요. 10개씩 묶음 1개와 낱개 4개가 되었어요.")
        self.play(FadeIn(t1), run_time=0.5)
        t2 = M(f"9와 5를 모으면 {g('14')}", 62).move_to([0, -1.6, 0])
        self.say(f"9와 5 → {g('14')}", "그래서 9와 5를 모으면 14예요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("가르기: 15")
        cards = VGroup(pair_card(15, 10, 5, size=60), pair_card(15, 7, 8, size=60), pair_card(15, 9, 6, size=60)).arrange(RIGHT, buff=1.1).scale(0.85).move_to([0, 0.6, 0])
        self.say("15를 여러 가지로 갈라요", "15를 둘로 갈라 볼까요? 10과 5, 7과 8, 9와 6으로 가를 수 있어요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cards], lag_ratio=0.4), run_time=1.6)
        t = M(f"10과 5로 가르면 {b('묶음')}과 {o('낱개')}가 바로 보여요", 50).move_to([0, -1.8, 0])
        self.say("10과 5로 가르기", "특히 10과 5로 가르면 10개씩 묶음 1개와 낱개 5개가 바로 보여요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        grp = teen(16, 0.75).move_to([0, 1.1, 0])
        q = M(f"구슬은 몇 개일까요? 두 가지로 읽어 보세요", 54).move_to([0, -0.6, 0])
        self.say("구슬은 몇 개?", "해 볼까요? 구슬은 모두 몇 개일까요? 두 가지로 읽어 보세요.")
        self.play(FadeIn(grp), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 1개, 낱개 6개 → {g('16')} (십육, 열여섯)", 56).move_to([0, -1.7, 0])
        self.say(f"{g('16')}", "10개씩 묶음 1개와 낱개 6개, 16이에요. 십육 또는 열여섯이라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        card = pair_card("?", 8, 4, size=80).move_to([0, 0.8, 0])
        q = M(f"8과 4를 모으면 얼마일까요?", 60).move_to([0, -1.2, 0])
        self.say("8과 4를 모으면?", "하나 더 해 볼까요? 8과 4를 모으면 얼마일까요? 10을 먼저 만들어 보세요.")
        self.play(FadeIn(card), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"4에서 2를 옮겨 10 → 남은 2 → {g('12')}", 56).move_to([0, -2.0, 0])
        self.say(f"{g('12')}", "4에서 2를 8에 옮기면 10, 남은 것이 2개. 10과 2를 모으면 12예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
