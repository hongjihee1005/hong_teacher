"""「수학 원리 돋보기」 1학년 36화 — 10을 만들어 세 수 더하기 (1-2 2단원 덧셈과 뺄셈(1) 7~8차시, 화 코드 1-2-2-e)

6 + 4 + 3: 앞의 두 수가 10의 짝 → 10 + 3 = 13 → 4 + 3 + 7: 뒤의 두 수로 10을 먼저 만들기(3 + 7 = 10, 4 + 10 = 14)
→ 앞에서부터 차례로 더하는 방법과 견주기 → 수 카드 뒤집기 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Brace, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dots, ten_frame


def eqrow(parts, size=96):
    return VGroup(*[T(p_, size, c) for p_, c in parts]).arrange(RIGHT, buff=0.3)


class G1Ep36(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 36
    EP_TITLE = "10을 만들어 세 수 더하기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.front_ten()
        self.back_ten()
        self.compare()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"세 수 가운데 {b('10이 되는 두 수')}를 먼저 더하면 쉬워요\n6 + 4 + 3 = 10 + 3 = 13 · 4 + 3 + 7 = 4 + 10 = 14",
                     next_preview="1학년 37화 · □, △, ○ 모양")
        self.wait(0.5)

    def front_ten(self):
        self.section("앞의 두 수로 10")
        e = eqrow([("6", BLUE), ("+", INK), ("4", BLUE), ("+", INK), ("3", ORANGE), ("=", INK), ("?", GREEN)]).move_to([0, 1.6, 0])
        self.say("6 + 4 + 3", "6 더하기 4 더하기 3을 계산해 볼까요?")
        self.play(FadeIn(e), run_time=0.5)
        br = Brace(VGroup(e[0], e[2]), DOWN, color=BLUE)
        ten = T("10", 76, BLUE).next_to(br, DOWN, buff=0.12)
        self.say(f"6과 4는 {b('10')}의 짝", "6과 4는 더해서 10이 되는 짝이에요. 먼저 더하면 10.")
        self.play(Create(br), FadeIn(ten), run_time=0.7)
        f = VGroup(ten_frame(10, colors=[BLUE] * 6 + [RED] * 4, cell=0.55), dots(3, ORANGE, cols=3, step=0.55, r=0.18)).arrange(RIGHT, buff=0.6).move_to([0, -1.1, 0])
        t = M(f"10 + 3 = {g('13')}", 66).next_to(f, RIGHT, buff=0.6)
        VGroup(f, t).move_to([0, -1.1, 0])
        self.say(f"10 + 3 = {g('13')}", "10에 3을 더하면 13. 10을 먼저 만들면 계산이 쉬워요.")
        self.play(FadeIn(f), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def back_ten(self):
        self.section("뒤의 두 수로 10")
        e = eqrow([("4", ORANGE), ("+", INK), ("3", BLUE), ("+", INK), ("7", BLUE), ("=", INK), ("?", GREEN)]).move_to([0, 1.6, 0])
        self.say("4 + 3 + 7", "이번에는 4 더하기 3 더하기 7이에요. 어떤 두 수가 10의 짝일까요?")
        self.play(FadeIn(e), run_time=0.5)
        br = Brace(VGroup(e[2], e[4]), DOWN, color=BLUE)
        ten = T("10", 76, BLUE).next_to(br, DOWN, buff=0.12)
        self.say(f"뒤의 3과 7이 {b('10')}", "뒤의 두 수 3과 7이 10의 짝이에요. 3과 7을 먼저 더하면 10.")
        self.play(Create(br), FadeIn(ten), run_time=0.7)
        t = M(f"4 + 10 = {g('14')}", 70).move_to([0, -1.2, 0])
        self.say(f"4 + 10 = {g('14')}", "4에 10을 더하면 14예요. 더하기만 있을 때는 10이 되는 두 수를 먼저 더해도 돼요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("두 방법 견주기")
        l1 = VGroup(T("앞에서부터", 40, SOFT), M(f"4 + 3 = 7 → 7 + 7 = {g('14')}", 52)).arrange(DOWN, buff=0.2).move_to([0, 1.3, 0])
        l2 = VGroup(T("10을 먼저", 40, SOFT), M(f"3 + 7 = 10 → 4 + 10 = {g('14')}", 52)).arrange(DOWN, buff=0.2).move_to([0, -0.5, 0])
        self.say("앞에서부터 더해도 같아요", "앞에서부터 차례로 더하면 4 더하기 3은 7, 7 더하기 7은 14. 답은 같지만 7 더하기 7은 조금 어려워요.")
        self.play(FadeIn(l1), run_time=0.6)
        self.say("10을 먼저 만들면 쉬워요", "10을 먼저 만들면 4 더하기 10, 바로 14를 알 수 있어요.")
        self.play(FadeIn(l2), Indicate(l2, color=GREEN, scale_factor=1.05), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("수 카드 뒤집기 놀이")
        cards = VGroup()
        for v in (2, 5, 8):
            r = RoundedRectangle(width=1.4, height=1.8, corner_radius=0.15, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)
            cards.add(VGroup(r, T(str(v), 80, BLUE).move_to(r)))
        cards.arrange(RIGHT, buff=0.5).move_to([0, 1.1, 0])
        self.say("카드 세 장을 뒤집어 더해요", "수 카드 세 장을 뒤집어 합을 구하는 놀이예요. 2, 5, 8이 나왔어요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cards], lag_ratio=0.2), run_time=0.8)
        box = VGroup(SurroundingRectangle(cards[0], color=GREEN, buff=0.08), SurroundingRectangle(cards[2], color=GREEN, buff=0.08))
        t = M(f"2와 8로 {g('10')} → 10 + 5 = {g('15')}", 60).move_to([0, -1.0, 0])
        self.say(f"2와 8로 10, 그리고 15", "2와 8이 10의 짝이에요. 10을 먼저 만들고 5를 더하면 15.")
        self.play(Create(box), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("7 + 3 + 6 = ?", 100, INK).move_to([0, 1.0, 0])
        self.say("7 + 3 + 6은?", "해 볼까요? 7 더하기 3 더하기 6은 얼마일까요? 10을 먼저 만들어 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"7 + 3 = {b('10')} → 10 + 6 = {g('16')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('16')}", "7과 3이 10의 짝이에요. 10에 6을 더하면 16.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = T("5 + 1 + 9 = ?", 100, INK).move_to([0, 1.0, 0])
        self.say("5 + 1 + 9는?", "하나 더 해 볼까요? 5 더하기 1 더하기 9는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"1 + 9 = {b('10')} → 5 + 10 = {g('15')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('15')}", "뒤의 1과 9가 10의 짝이에요. 5에 10을 더하면 15.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
