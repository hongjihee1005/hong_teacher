"""「수학 원리 돋보기」 1학년 26화 — 어느 수가 더 클까? 묶음부터 (1-1 5단원 50까지의 수 9차시, 화 코드 1-1-5-f)

'크다, 작다' 놀이 → 10개씩 묶음 수가 다르면 묶음이 많은 수가 큼(32와 25) → 묶음이 같으면 낱개로(36과 34)
→ 세 수의 크기 비교(가장 큰 수·가장 작은 수) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, tens_ones


def card(v, c=INK):
    r = RoundedRectangle(width=1.9, height=1.5, corner_radius=0.2, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)
    return VGroup(r, T(str(v), 80, c).move_to(r))


class G1Ep26(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 26
    EP_TITLE = "어느 수가 더 클까? 묶음부터"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.tens_first()
        self.ones_next()
        self.three()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"먼저 {b('10개씩 묶음')}의 수를 견주고\n묶음이 같으면 {o('낱개')}의 수를 견주어요",
                     next_preview="1학년 27화 · 10개씩 묶어 세면 왜 편할까?")
        self.wait(0.5)

    def tens_first(self):
        self.section("묶음이 다를 때")
        a = tens_ones(3, 2, h=1.8).move_to([-3.4, 0.9, 0])
        c = tens_ones(2, 5, h=1.8).move_to([3.2, 0.9, 0])
        la = T("32", 80, BLUE).next_to(a, DOWN, buff=0.3)
        lc = T("25", 80, ORANGE).next_to(c, DOWN, buff=0.3)
        self.say("32와 25, 어느 수가 더 클까요?", "32와 25를 견주어 볼까요? 25는 낱개가 더 많은데, 25가 더 클까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t = M(f"묶음 {b('3개')} > 묶음 {o('2개')} → {b('32')}가 더 커요", 54).move_to([0, -1.9, 0])
        self.say(f"묶음이 많은 {b('32')}", "10개씩 묶음을 먼저 견주어요. 32는 묶음 3개, 25는 묶음 2개. 묶음이 더 많은 32가 더 커요.")
        self.play(Indicate(a[0], color=BLUE), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def ones_next(self):
        self.section("묶음이 같을 때")
        a = tens_ones(3, 6, h=1.8).move_to([-3.4, 0.9, 0])
        c = tens_ones(3, 4, h=1.8).move_to([3.2, 0.9, 0])
        la = T("36", 80, BLUE).next_to(a, DOWN, buff=0.3)
        lc = T("34", 80, ORANGE).next_to(c, DOWN, buff=0.3)
        self.say("36과 34", "36과 34는 어떨까요? 10개씩 묶음이 둘 다 3개로 같아요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t = M(f"묶음이 같으면 낱개: {b('6')} > {o('4')} → {b('36')}이 더 커요", 52).move_to([0, -1.9, 0])
        self.say(f"낱개가 많은 {b('36')}", "묶음이 같으면 낱개를 견주어요. 낱개 6개와 4개. 36이 34보다 커요.")
        self.play(Indicate(a[1], color=BLUE), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 수 견주기")
        cs = VGroup(card(41), card(28), card(45)).arrange(RIGHT, buff=1.0).move_to([0, 1.2, 0])
        self.say("41, 28, 45", "41, 28, 45. 세 수 가운데 가장 큰 수와 가장 작은 수를 찾아볼까요?")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in cs], lag_ratio=0.2), run_time=0.8)
        t1 = M(f"묶음: 4, 2, 4 → 묶음이 가장 적은 {o('28')}이 가장 작아요", 46).move_to([0, -0.4, 0])
        self.say(f"가장 작은 수 {o('28')}", "먼저 묶음을 보면 4개, 2개, 4개. 묶음이 가장 적은 28이 가장 작아요.")
        self.play(FadeIn(t1), Indicate(cs[1], color=ORANGE), run_time=0.7)
        t2 = M(f"41과 45는 낱개로: 5 > 1 → {b('45')}가 가장 커요", 46).move_to([0, -1.3, 0])
        self.say(f"가장 큰 수 {b('45')}", "41과 45는 묶음이 같으니 낱개를 견주어요. 45가 가장 커요.")
        self.play(FadeIn(t2), Indicate(cs[2], color=BLUE), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("'크다, 작다' 놀이")
        a = card(23, BLUE).move_to([-2.2, 1.0, 0])
        c = card(32, ORANGE).move_to([2.2, 1.0, 0])
        rule = M(f"두 사람이 카드를 한 장씩! {b('더 큰 수')}가 이겨요", 50).move_to([0, -0.6, 0])
        self.say("카드를 한 장씩 뒤집어요", "크다, 작다 놀이예요. 두 사람이 수 카드를 한 장씩 뒤집어서 더 큰 수를 낸 사람이 이겨요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(rule), run_time=0.7)
        t = M(f"23과 32: 묶음 2 &lt; 3 → {o('32')} 승리", 54).move_to([0, -1.6, 0])
        self.say(f"{o('32')}가 이겨요", "23과 32. 숫자는 같지만 자리가 달라요. 묶음 2개와 3개를 견주면 32가 더 커서 이겨요.")
        self.play(FadeIn(t), Indicate(c, color=GREEN), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"{b('19')}와 {o('21')} 중에서 더 큰 수는?", 72).move_to([0, 1.0, 0])
        self.say("19와 21 중 더 큰 수는?", "해 볼까요? 19와 21 가운데 더 큰 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 1개 &lt; 2개 → {g('21')}이 더 커요", 60).move_to([0, -1.0, 0])
        self.say(f"{g('21')}", "19는 낱개가 많지만 묶음이 1개, 21은 묶음이 2개예요. 21이 더 커요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"33, 38, 30 중에서 {o('가장 작은 수')}는?", 66).move_to([0, 1.0, 0])
        self.say("가장 작은 수는?", "하나 더 해 볼까요? 33, 38, 30 가운데 가장 작은 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음은 모두 3개 → 낱개 3, 8, 0 → {g('30')}", 58).move_to([0, -1.0, 0])
        self.say(f"{g('30')}", "세 수 모두 묶음이 3개예요. 낱개가 3개, 8개, 0개이니 30이 가장 작아요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
