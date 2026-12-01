"""「수학 원리 돋보기」 1학년 33화 — 세 수의 뺄셈 (1-2 2단원 덧셈과 뺄셈(1) 3차시, 화 코드 1-2-2-b)

쿠키 9개 중에서 동생이 3개, 내가 2개를 먹음 → 9 − 3 − 2 = 4 (앞에서부터 차례로)
→ 계산 과정 쓰기 → 순서를 바꾸면 안 되는 까닭(9 − 3 − 2를 3 − 2부터 하면 틀림) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Brace, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots


class G1Ep33(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 33
    EP_TITLE = "세 수의 뺄셈"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.story()
        self.steps()
        self.order()
        self.another()
        self.practice()
        self.practice2()
        self.closing(f"세 수의 뺄셈은 {b('앞에서부터 차례로')} 빼요\n9 − 3 − 2 = 6 − 2 = 4",
                     next_preview="1학년 34화 · 더해서 10이 되는 두 수")
        self.wait(0.5)

    def story(self):
        self.section("쿠키를 먹었어요")
        ck = VGroup(*[dot("#C98B4B", 0.32) for _ in range(9)]).arrange(RIGHT, buff=0.3).move_to([0, 1.0, 0])
        self.say("쿠키 9개", "접시에 쿠키 9개가 있어요. 동생이 3개를 먹고, 내가 2개를 먹었어요. 남은 쿠키는 몇 개일까요?")
        self.play(FadeIn(ck, lag_ratio=0.1), run_time=0.8)
        c1 = VGroup(*[Cross(ck[k], stroke_color=BLUE, stroke_width=6).scale(0.8) for k in (8, 7, 6)])
        c2 = VGroup(*[Cross(ck[k], stroke_color=ORANGE, stroke_width=6).scale(0.8) for k in (5, 4)])
        self.play(LaggedStart(*[Create(c) for c in c1], lag_ratio=0.3), run_time=0.8)
        self.play(LaggedStart(*[Create(c) for c in c2], lag_ratio=0.3), run_time=0.6)
        eq = M(f"9 − 3 − 2 = {o('?')}", 90).move_to([0, -1.2, 0])
        self.say("9 − 3 − 2", "식으로 쓰면 9 빼기 3 빼기 2예요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def steps(self):
        self.section("앞에서부터 차례로")
        eq = VGroup(T("9", 100, INK), T("−", 90, INK), T("3", 100, BLUE), T("−", 90, INK), T("2", 100, ORANGE), T("=", 90, INK), T("?", 100, GREEN)).arrange(RIGHT, buff=0.35).move_to([0, 1.5, 0])
        self.play(FadeIn(eq), run_time=0.5)
        br = Brace(VGroup(eq[0], eq[2]), DOWN, color=BLUE)
        six = T("6", 80, BLUE).next_to(br, DOWN, buff=0.15)
        self.say(f"먼저 9 − 3 = {b('6')}", "앞에서부터 차례로 빼요. 먼저 9에서 3을 빼면 6.")
        self.play(Create(br), FadeIn(six), run_time=0.7)
        nxt = VGroup(T("6", 100, BLUE), T("−", 90, INK), T("2", 100, ORANGE), T("=", 90, INK), T("4", 100, GREEN)).arrange(RIGHT, buff=0.35).move_to([0, -1.1, 0])
        self.say(f"그다음 6 − 2 = {g('4')}", "그다음 6에서 2를 빼면 4. 남은 쿠키는 4개예요.")
        self.play(FadeIn(nxt), run_time=0.7)
        self.play(eq[6].animate.become(T("4", 100, GREEN).move_to(eq[6])), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def order(self):
        self.section("순서를 지켜요")
        good = M(f"9 − 3 − 2 = 6 − 2 = {g('4')}  (맞아요)", 60).move_to([0, 1.2, 0])
        bad = M(f"9 − (3 − 2)처럼 뒤부터 하면 9 − 1 = 8  (틀려요)", 52).move_to([0, -0.1, 0])
        self.say("뒤부터 빼면 안 돼요", "세 수의 뺄셈은 꼭 앞에서부터 빼야 해요. 뒤의 3 빼기 2를 먼저 해서 9에서 1을 빼면 8이 되어 틀려요.")
        self.play(FadeIn(good), run_time=0.6)
        self.play(FadeIn(bad), run_time=0.6)
        t = M(f"뺄셈은 {b('앞에서부터')} 차례로!", 58).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def another(self):
        self.section("다른 세 수")
        lines = VGroup(M(f"8 − 1 − 4", 70), M(f"= {b('7')} − 4", 70), M(f"= {g('3')}", 70)).arrange(DOWN, buff=0.35, aligned_edge=LEFT).move_to([0, 0.4, 0])
        self.say("8 − 1 − 4", "8 빼기 1 빼기 4. 8에서 1을 먼저 빼면 7, 7에서 4를 빼면 3이에요.")
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.2) for l in lines], lag_ratio=0.5), run_time=1.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("7 − 2 − 3 = ?", 100, INK).move_to([0, 1.0, 0])
        self.say("7 − 2 − 3은?", "해 볼까요? 7 빼기 2 빼기 3은 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"7 − 2 = {b('5')}, 5 − 3 = {g('2')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('2')}", "7에서 2를 먼저 빼면 5, 5에서 3을 빼면 2예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"풍선 8개 중 2개가 터지고, 3개가 날아갔어요.\n남은 풍선은 몇 개일까요?", 56).move_to([0, 1.0, 0])
        self.say("남은 풍선은?", "하나 더 해 볼까요? 풍선 8개 중에서 2개가 터지고, 3개가 날아갔어요. 남은 풍선은 몇 개일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"8 − 2 − 3 = {b('6')} − 3 = {g('3')}", 66).move_to([0, -1.2, 0])
        self.say(f"{g('3')}개", "8 빼기 2 빼기 3. 8에서 2를 빼면 6, 6에서 3을 빼면 3. 남은 풍선은 3개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
