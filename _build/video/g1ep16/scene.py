"""「수학 원리 돋보기」 1학년 16화 — 답이 같은 덧셈식 찾기 (1-1 3단원 덧셈과 뺄셈 12차시, 화 코드 1-1-3-h)

내가 고른 수 6 → 합이 6인 덧셈식을 여러 가지로(0 + 6 … 6 + 0), 규칙 있게 늘어놓기(앞 수 1 커지면 뒤 수 1 작아짐)
→ 고른 수 3이 답인 뺄셈식 여러 가지(4 − 1, 5 − 2 …) → 발표하기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes


class G1Ep16(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 16
    EP_TITLE = "답이 같은 덧셈식 찾기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.pick()
        self.add_list()
        self.pattern()
        self.sub_list()
        self.practice()
        self.practice2()
        self.closing(f"답이 같은 식은 여러 가지예요\n더하는 두 수 중 하나가 {b('1 커지면')} 다른 하나는 {o('1 작아져요')}",
                     next_preview="1학년 17화 · 어느 것이 더 길까?")
        self.wait(0.5)

    def pick(self):
        self.section("내가 고른 수")
        card = VGroup(RoundedRectangle(width=2.4, height=3.0, corner_radius=0.25, fill_color="#FFFFFF", fill_opacity=1, stroke_color=GREEN, stroke_width=7),
                      T("6", 150, GREEN))
        card[1].move_to(card[0])
        card.move_to([0, 0.4, 0])
        self.say("수 카드 6을 골랐어요", "수 카드에서 6을 골랐어요. 계산한 값이 6이 되는 식을 여러 가지로 만들어 볼까요?")
        self.play(FadeIn(card, shift=UP * 0.3), run_time=0.7)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def add_list(self):
        self.section("합이 6인 덧셈식")
        rows = VGroup()
        for a in range(0, 7):
            cs = VGroup(*(([cubes(a, BLUE, s=0.36)] if a else []) + ([cubes(6 - a, ORANGE, s=0.36)] if 6 - a else []))).arrange(RIGHT, buff=0.08)
            t = M(f"{b(str(a))} + {o(str(6 - a))} = {g('6')}", 42)
            rows.add(VGroup(t, cs).arrange(RIGHT, buff=0.5))
        rows.arrange(DOWN, buff=0.1, aligned_edge=LEFT).move_to([0, 0.45, 0])
        self.say("연결 모형 6개를 둘로 나누어요", "연결 모형 6개를 파랑과 주황 두 부분으로 나누어 보면 덧셈식을 만들 수 있어요.")
        for r in rows:
            self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.45)
        self.say("0 + 6부터 6 + 0까지 7가지", "0 더하기 6, 1 더하기 5, 2 더하기 4, 3 더하기 3, 4 더하기 2, 5 더하기 1, 6 더하기 0. 모두 6이에요.")
        self.wait(1.8)
        self.settle()
        clear_stage(self, 0.5)

    def pattern(self):
        self.section("규칙 찾기")
        rows = VGroup(*[M(f"{b(str(a))} + {o(str(6 - a))} = 6", 52) for a in range(1, 6)]).arrange(DOWN, buff=0.2).move_to([-2.4, 0.4, 0])
        up = M(f"앞의 수 {b('1씩 커지고')}", 46).move_to([3.0, 1.1, 0])
        dn = M(f"뒤의 수 {o('1씩 작아져요')}", 46).move_to([3.0, 0.0, 0])
        same = M(f"그래서 합은 {g('언제나 6')}", 46).move_to([3.0, -1.1, 0])
        self.say("차례로 늘어놓으면 규칙이 보여요", "식을 차례로 늘어놓으면 규칙이 보여요.")
        self.play(FadeIn(rows, lag_ratio=0.15), run_time=1.0)
        self.say(f"앞 수 1 커지면 뒤 수 1 작아져요", "앞의 수가 1씩 커지면 뒤의 수는 1씩 작아져요. 하나를 옮긴 것이라 합은 언제나 6이에요.")
        self.play(FadeIn(up), run_time=0.5)
        self.play(FadeIn(dn), run_time=0.5)
        self.play(FadeIn(same), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def sub_list(self):
        self.section("차가 3인 뺄셈식")
        card = VGroup(RoundedRectangle(width=1.6, height=2.0, corner_radius=0.2, fill_color="#FFFFFF", fill_opacity=1, stroke_color=GREEN, stroke_width=6),
                      T("3", 100, GREEN))
        card[1].move_to(card[0])
        card.move_to([-5.0, 0.5, 0])
        eqs = VGroup(*[M(f"{a} − {a - 3} = {g('3')}", 56) for a in range(3, 10)]).arrange_in_grid(rows=3, buff=(0.9, 0.35)).move_to([1.2, 0.4, 0])
        self.say("이번에는 3을 골랐어요", "이번에는 3을 골랐어요. 계산한 값이 3이 되는 뺄셈식을 만들어 볼까요?")
        self.play(FadeIn(card), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(e) for e in eqs], lag_ratio=0.2), run_time=1.6)
        self.say("빼어지는 수와 빼는 수가 함께 1씩 커져요", "3 빼기 0, 4 빼기 1, 5 빼기 2 … 빼어지는 수와 빼는 수가 함께 1씩 커지면 답은 그대로 3이에요.")
        self.wait(1.8)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"합이 {g('5')}인 덧셈식을 두 개 써 보세요", 60).move_to([0, 1.0, 0])
        self.say("합이 5인 덧셈식", "해 볼까요? 합이 5인 덧셈식을 두 개 써 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"예) 1 + 4 = 5 · 2 + 3 = 5 · 5 + 0 = 5 …", 54).move_to([0, -0.8, 0])
        self.say("예: 1 + 4, 2 + 3", "1 더하기 4, 2 더하기 3, 3 더하기 2, 4 더하기 1, 0 더하기 5, 5 더하기 0. 이 가운데 두 개를 쓰면 돼요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"2 + 5 = 7, 3 + 4 = 7, 4 + {o('□')} = 7", 70).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 2 더하기 5, 3 더하기 4, 4 더하기 네모. 모두 7이에요. 네모는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"앞 수가 1 커지면 뒤 수는 1 작아져요 → {g('3')}", 54).move_to([0, -1.0, 0])
        self.say(f"{g('3')}", "앞의 수가 3에서 4로 1 커졌으니, 뒤의 수는 4에서 1 작아진 3이에요. 4 더하기 3은 7.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
