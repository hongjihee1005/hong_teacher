"""「수학 원리 돋보기」 1학년 38화 — 몇 시 (1-2 3단원 모양과 시각 5차시, 화 코드 1-2-3-b)

시계의 짧은바늘·긴바늘 → 긴바늘이 12를 가리키면 '몇 시', 짧은바늘이 가리키는 수가 몇 시 → 3시 읽고 쓰기
→ 시계에 9시 나타내기 → 그 시각에 하는 일(8시 등교, 12시 점심, 9시 잠자기) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rotate, SurroundingRectangle, VGroup, Write)
import numpy as np

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, clock


class G1Ep38(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 38
    EP_TITLE = "몇 시"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.hands()
        self.three()
        self.set_nine()
        self.day()
        self.practice()
        self.practice2()
        self.closing(f"{b('긴바늘이 12')}를 가리키면 '몇 시'\n{o('짧은바늘')}이 가리키는 수를 읽어요 → 3시",
                     next_preview="1학년 39화 · 몇 시 30분")
        self.wait(0.5)

    def hands(self):
        self.section("시계의 두 바늘")
        c = clock(3, 0, r=1.9, center=(-2.4, 0.4, 0))
        self.say("시계에는 바늘이 두 개", "시계를 볼까요? 시계에는 바늘이 두 개 있어요.")
        self.play(FadeIn(c), run_time=0.6)
        l1 = M(f"{o('짧은바늘')}: 몇 시인지", 50).move_to([3.0, 1.0, 0])
        l2 = M(f"{b('긴바늘')}: 몇 분인지", 50).move_to([3.0, -0.1, 0])
        self.say(f"{o('짧은바늘')}과 {b('긴바늘')}", "짧고 굵은 바늘은 짧은바늘, 길고 가는 바늘은 긴바늘이에요. 짧은바늘은 몇 시인지 알려 줘요.")
        self.play(Indicate(c[2], color=ORANGE, scale_factor=1.2), FadeIn(l1), run_time=0.8)
        self.play(Indicate(c[3], color=BLUE, scale_factor=1.1), FadeIn(l2), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("3시")
        c = clock(3, 0, r=1.9, center=(-2.4, 0.4, 0))
        self.play(FadeIn(c), run_time=0.5)
        t1 = M(f"긴바늘 → {b('12')}", 52).move_to([3.0, 1.3, 0])
        t2 = M(f"짧은바늘 → {o('3')}", 52).move_to([3.0, 0.4, 0])
        t3 = M(f"{g('3시')} (세 시)", 64).move_to([3.0, -0.7, 0])
        self.say(f"긴바늘이 {b('12')}", "긴바늘이 12를 가리키고 있어요. 긴바늘이 12에 있으면 몇 시예요.")
        self.play(Indicate(c[3], color=BLUE), FadeIn(t1), run_time=0.7)
        self.say(f"짧은바늘이 {o('3')}", "짧은바늘은 3을 가리켜요.")
        self.play(Indicate(c[2], color=ORANGE), FadeIn(t2), run_time=0.7)
        self.say(f"{g('3시')}", "그래서 3시예요. 세 시라고 읽어요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def set_nine(self):
        self.section("9시를 나타내기")
        c = clock(12, 0, r=1.9, center=(-2.4, 0.4, 0))
        self.say("9시를 시계에 나타내요", "9시를 시계에 나타내 볼까요? 긴바늘은 12에 두고, 짧은바늘을 9로 돌려요.")
        self.play(FadeIn(c), run_time=0.5)
        c9 = clock(9, 0, r=1.9, center=(-2.4, 0.4, 0))
        self.play(c.animate.become(c9), run_time=1.2)
        t = M(f"긴바늘 {b('12')}, 짧은바늘 {o('9')} → {g('9시')}", 50).move_to([3.0, 0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def day(self):
        self.section("그 시각에 하는 일")
        items = [(8, "학교에 가요"), (12, "점심을 먹어요"), (9, "잠을 자요")]
        cols = VGroup(*[VGroup(clock(h, 0, r=1.1), T(f"{h}시", 50, GREEN), T(txt, 36, INK)).arrange(DOWN, buff=0.2) for h, txt in items]).arrange(RIGHT, buff=1.2).move_to([0, 0.4, 0])
        self.say("하루의 시각", "하루 동안 시각에 맞추어 하는 일이 있어요. 8시에 학교에 가고, 12시에 점심을 먹고, 밤 9시에 잠을 자요.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in cols], lag_ratio=0.4), run_time=1.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        c = clock(7, 0, r=1.7, center=(0, 1.0, 0))
        q = M(f"몇 시일까요?", 60).move_to([0, -1.1, 0])
        self.say("몇 시일까요?", "해 볼까요? 시계가 가리키는 시각은 몇 시일까요?")
        self.play(FadeIn(c), FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"긴바늘 12, 짧은바늘 7 → {g('7시')}", 58).move_to([0, -2.0, 0])
        self.say(f"{g('7시')}", "긴바늘이 12, 짧은바늘이 7을 가리키니까 7시예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"11시에 긴바늘과 짧은바늘은 각각 어디를 가리킬까요?", 50).move_to([0, 1.8, 0])
        self.say("11시의 바늘은?", "하나 더 해 볼까요? 11시에 긴바늘과 짧은바늘은 각각 어디를 가리킬까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        c = clock(11, 0, r=1.4, center=(-2.6, -0.4, 0))
        a = M(f"긴바늘 {b('12')}\n짧은바늘 {o('11')}", 56).move_to([2.6, -0.4, 0])
        self.say("긴바늘 12, 짧은바늘 11", "긴바늘은 12, 짧은바늘은 11을 가리켜요.")
        self.play(FadeIn(c), FadeIn(a), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
