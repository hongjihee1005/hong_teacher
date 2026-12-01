"""「수학 원리 돋보기」 1학년 39화 — 몇 시 30분 (1-2 3단원 모양과 시각 6~7차시, 화 코드 1-2-3-c)

3시에서 긴바늘이 반 바퀴 돌아 6을 가리킴 → 3시 30분(짧은바늘은 3과 4 사이) → 바늘의 움직임
→ 시계에 10시 30분 나타내기 → 그 시각에 하는 일 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, ValueTracker, VGroup, Write, always_redraw)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, R, RED, PURPLE, YELLOW, clock


class G1Ep39(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 39
    EP_TITLE = "몇 시 30분"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.half()
        self.read()
        self.set_time()
        self.day()
        self.practice()
        self.practice2()
        self.closing(f"{b('긴바늘이 6')}을 가리키면 '몇 시 30분'\n{o('짧은바늘')}은 두 수 사이 → 앞의 수를 읽어요 (3시 30분)",
                     next_preview="1학년 40화 · (몇) + (몇) = (십몇)")
        self.wait(0.5)

    def half(self):
        self.section("긴바늘이 반 바퀴")
        m = ValueTracker(0)
        c = always_redraw(lambda: clock(3, m.get_value(), r=1.9, center=(-4.2, 0.4, 0)))
        self.add(c)
        self.say("3시에서 긴바늘이 움직여요", "3시예요. 이제 긴바늘이 천천히 돌아가요. 짧은바늘도 조금씩 움직여요.")
        self.wait(0.6)
        self.play(m.animate.set_value(30), run_time=3.0)
        t1 = M(f"긴바늘 → {b('6')} (반 바퀴)", 50).move_to([3.0, 1.0, 0])
        t2 = M(f"짧은바늘 → {o('3과 4 사이')}", 50).move_to([3.0, 0.0, 0])
        self.say(f"긴바늘이 {b('6')}에", "긴바늘이 반 바퀴 돌아 6을 가리켜요. 짧은바늘은 3과 4 사이, 한가운데에 있어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.remove(c)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("3시 30분")
        c = clock(3, 30, r=1.9, center=(-4.2, 0.4, 0))
        self.play(FadeIn(c), run_time=0.5)
        t = R(M(f"{g('3시 30분')}\n(세 시 삼십 분)", 60), 0.8, -1.6)
        note = R(M(f"짧은바늘이 3과 4 사이면\n{o('앞의 수 3')}을 읽어요", 44), -1.0, -1.6)
        self.say(f"{g('3시 30분')}", "이 시각은 3시 30분이에요. 세 시 삼십 분이라고 읽어요.")
        self.play(FadeIn(t), run_time=0.6)
        self.say("앞의 수를 읽어요", "짧은바늘이 3과 4 사이에 있을 때는 앞의 수 3을 읽어요. 4시가 아니에요.")
        self.play(FadeIn(note), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def set_time(self):
        self.section("10시 30분 나타내기")
        c = clock(10, 30, r=1.9, center=(-4.2, 0.4, 0))
        steps = VGroup(M(f"① 긴바늘을 {b('6')}에", 48), M(f"② 짧은바늘을 {o('10과 11 사이')}에", 48)).arrange(DOWN, buff=0.4, aligned_edge=LEFT).move_to([0, 0.6, 0]).align_to([-1.6, 0, 0], LEFT)
        self.say("10시 30분을 나타내요", "10시 30분을 시계에 나타내 볼까요? 긴바늘을 6에 두고, 짧은바늘을 10과 11 사이 가운데에 둬요.")
        self.play(FadeIn(c), FadeIn(steps[0]), run_time=0.7)
        self.play(FadeIn(steps[1]), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def day(self):
        self.section("그 시각에 하는 일")
        items = [(9, 30, "1교시를 해요"), (12, 30, "점심을 먹어요"), (4, 30, "학원에 가요")]
        cols = VGroup(*[VGroup(clock(h, m, r=1.1), T(f"{h}시 30분", 44, GREEN), T(txt, 34, INK)).arrange(DOWN, buff=0.2) for h, m, txt in items]).arrange(RIGHT, buff=1.0).move_to([0, 0.4, 0])
        self.say("몇 시 30분에 하는 일", "몇 시 30분에 하는 일을 말해 볼까요? 9시 30분에 공부하고, 12시 30분에 점심을 먹고, 4시 30분에 학원에 가요.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in cols], lag_ratio=0.4), run_time=1.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        c = clock(6, 30, r=1.7, center=(0, 1.0, 0))
        q = M(f"몇 시 몇 분일까요?", 60).move_to([0, -1.1, 0])
        self.say("몇 시 몇 분?", "해 볼까요? 시계가 가리키는 시각은 몇 시 몇 분일까요?")
        self.play(FadeIn(c), FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"긴바늘 6, 짧은바늘 6과 7 사이 → {g('6시 30분')}", 54).move_to([0, -2.0, 0])
        self.say(f"{g('6시 30분')}", "긴바늘이 6, 짧은바늘이 6과 7 사이에 있으니까 6시 30분이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        c = clock(1, 30, r=1.7, center=(0, 1.0, 0))
        q = M(f"이 시각은 1시 30분일까요, 2시 30분일까요?", 54).move_to([0, -1.1, 0])
        self.say("1시 30분? 2시 30분?", "하나 더 해 볼까요? 짧은바늘이 1과 2 사이에 있어요. 1시 30분일까요, 2시 30분일까요?")
        self.play(FadeIn(c), FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"앞의 수를 읽어요 → {g('1시 30분')}", 58).move_to([0, -2.0, 0])
        self.say(f"{g('1시 30분')}", "짧은바늘이 1과 2 사이면 앞의 수 1을 읽어요. 1시 30분이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
