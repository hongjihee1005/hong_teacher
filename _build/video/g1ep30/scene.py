"""「수학 원리 돋보기」 1학년 30화 — 크기 비교와 부등호 > < (1-2 1단원 100까지의 수 7차시, 화 코드 1-2-1-d)

그림·연결 모형으로 두 수 비교(묶음 먼저, 같으면 낱개) → 부등호: 63 > 58 '63은 58보다 큽니다', 58 < 63
→ 부등호는 큰 수 쪽으로 벌어져요 → 세 수 골라 크기 비교 / 해 볼까요 2문제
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


class G1Ep30(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 30
    EP_TITLE = "크기 비교와 부등호"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.blocks()
        self.sign()
        self.mouth()
        self.same_tens()
        self.three()
        self.practice()
        self.practice2()
        self.closing(f"부등호는 {b('큰 수 쪽으로')} 벌어져요\n묶음을 먼저, 같으면 낱개를 견주어요",
                     next_preview="1학년 31화 · 짝수와 홀수")
        self.wait(0.5)

    def blocks(self):
        self.section("모형으로 견주기")
        a = tens_ones(6, 3, h=1.8).move_to([-3.4, 0.9, 0])
        c = tens_ones(5, 8, h=1.8).move_to([3.2, 0.9, 0])
        la = T("63", 80, BLUE).next_to(a, DOWN, buff=0.3)
        lc = T("58", 80, ORANGE).next_to(c, DOWN, buff=0.3)
        self.say("63과 58", "63과 58을 연결 모형으로 나타냈어요. 어느 수가 더 클까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t = M(f"묶음 {b('6개')}와 {o('5개')} → {b('63')}이 더 커요", 54).move_to([0, -1.9, 0])
        self.say(f"{b('63')}이 더 커요", "10개씩 묶음을 먼저 견주면 6개와 5개. 묶음이 많은 63이 더 커요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def sign(self):
        self.section("부등호로 나타내기")
        e1 = VGroup(T("63", 110, BLUE), T(">", 110, GREEN), T("58", 110, ORANGE)).arrange(RIGHT, buff=0.4).move_to([-3.4, 0.9, 0])
        r1 = M(f"63은 58보다 {b('큽니다')}", 54).next_to(e1, DOWN, buff=0.3)
        e2 = VGroup(T("58", 110, ORANGE), T("<", 110, GREEN), T("63", 110, BLUE)).arrange(RIGHT, buff=0.4).move_to([3.4, 0.9, 0])
        r2 = M(f"58은 63보다 {o('작습니다')}", 54).next_to(e2, DOWN, buff=0.3)
        self.say(f"> 와 &lt; 를 써요", "두 수의 크기를 비교할 때는 부등호를 써요.")
        self.play(Write(e1), run_time=0.8)
        self.say("63 > 58", "위의 식은 63은 58보다 큽니다라고 읽어요.")
        self.play(FadeIn(r1), run_time=0.5)
        self.play(Write(e2), run_time=0.8)
        self.say("58 &lt; 63", "아래 식은 58은 63보다 작습니다라고 읽어요.")
        self.play(FadeIn(r2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def mouth(self):
        self.section("부등호 기억하기")
        s = T(">", 220, GREEN).move_to([0, 0.6, 0])
        big = T("큰 수", 60, BLUE).next_to(s, LEFT, buff=0.6)
        small = T("작은 수", 60, ORANGE).next_to(s, RIGHT, buff=0.6)
        self.say("벌어진 쪽에 큰 수", "부등호는 벌어진 쪽에 큰 수, 뾰족한 쪽에 작은 수가 와요.")
        self.play(FadeIn(s), run_time=0.5)
        self.play(FadeIn(big, shift=RIGHT * 0.2), FadeIn(small, shift=LEFT * 0.2), run_time=0.6)
        t = M(f"{b('벌어진 쪽')} → 큰 수 · {o('뾰족한 쪽')} → 작은 수", 52).move_to([0, -1.8, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def same_tens(self):
        self.section("묶음이 같으면")
        e = VGroup(T("74", 110, INK), T("□", 110, ORANGE), T("79", 110, INK)).arrange(RIGHT, buff=0.5).move_to([0, 1.0, 0])
        self.say("74와 79", "74와 79는 어떨까요? 10개씩 묶음이 7개로 같아요.")
        self.play(FadeIn(e), run_time=0.6)
        t = M(f"낱개 4 &lt; 9 → 74 {g('&lt;')} 79", 62).move_to([0, -0.7, 0])
        self.say(f"74 {g('&lt;')} 79", "묶음이 같으면 낱개를 견주어요. 4개는 9개보다 작으니까 74는 79보다 작습니다.")
        self.play(e[1].animate.become(T("<", 110, GREEN).move_to(e[1])), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 수 견주기")
        cs = VGroup(card(81), card(49), card(86)).arrange(RIGHT, buff=1.0).move_to([0, 1.2, 0])
        self.say("세 수 가운데 가장 큰 수는?", "수 카드 81, 49, 86을 골랐어요. 가장 큰 수와 가장 작은 수는 무엇일까요?")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in cs], lag_ratio=0.2), run_time=0.8)
        t = M(f"가장 작은 수 {o('49')} · 가장 큰 수 {b('86')}\n49 &lt; 81 &lt; 86", 54).move_to([0, -0.9, 0])
        self.say(f"{o('49')} &lt; 81 &lt; {b('86')}", "묶음이 4개인 49가 가장 작고, 81과 86은 낱개를 견주어 86이 가장 커요. 작은 수부터 49, 81, 86.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"92 {o('○')} 89   (○에 > 또는 &lt;)", 84).move_to([0, 1.0, 0])
        self.say("○에 알맞은 부등호는?", "해 볼까요? 92와 89 사이 동그라미에 알맞은 부등호를 넣어 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 9 > 8 → 92 {g('>')} 89", 66).move_to([0, -1.0, 0])
        self.say(f"92 {g('>')} 89", "묶음이 9개와 8개, 92가 더 커요. 92는 89보다 큽니다. 벌어진 쪽이 92를 향해요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"55 {o('○')} 57", 96).move_to([0, 1.0, 0])
        self.say("55와 57", "하나 더 해 볼까요? 55와 57을 부등호로 나타내 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음이 같고 낱개 5 &lt; 7 → 55 {g('&lt;')} 57", 62).move_to([0, -1.0, 0])
        self.say(f"55 {g('&lt;')} 57", "묶음이 같으니 낱개를 견주어요. 55는 57보다 작습니다.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
