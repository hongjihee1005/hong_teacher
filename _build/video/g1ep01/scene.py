"""「수학 원리 돋보기」 1학년 1화 — 1부터 5까지 어떻게 셀까? (1-1 1단원 9까지의 수 2~3차시, 화 코드 1-1-1-a)

학교 갈 준비물을 하나씩 짚으며 세기 → 마지막에 센 수가 개수 → 1~5 쓰고 읽기(하나·일 …)
→ 수를 보고 그만큼 들기(연결 모형) / 해 볼까요: 구슬 4개
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import DOWN, LEFT, RIGHT, UP, FadeIn, Indicate, LaggedStart, VGroup, Write

from series_style import BLUE, GREEN, INK, ORANGE, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, cubes, dot, dots
from manim import RoundedRectangle, Rectangle, SurroundingRectangle, Create

NATIVE = ["하나", "둘", "셋", "넷", "다섯"]
SINO = ["일", "이", "삼", "사", "오"]


class G1Ep01(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 1
    EP_TITLE = "1부터 5까지 어떻게 셀까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.bag()
        self.five()
        self.mine()
        self.pick()
        self.practice()
        self.practice2()
        self.closing(f"하나씩 짚으며 세고, {b('마지막에 센 수')}가 개수예요\n1 하나 · 2 둘 · 3 셋 · 4 넷 · 5 다섯",
                     next_preview="1학년 2화 · 6부터 9까지 어떻게 셀까?")
        self.wait(0.5)

    def bag(self):
        self.section("준비물 세기")
        rows = [("지우개", 1, PURPLE), ("공책", 2, BLUE), ("연필", 3, ORANGE)]
        objs = VGroup()
        for k, (name, n, c) in enumerate(rows):
            lab = T(name, 46, INK)
            ds = dots(n, c, cols=n, step=0.85, r=0.3)
            row = VGroup(lab, ds).arrange(RIGHT, buff=0.7)
            row.move_to([-1.2, 1.7 - k * 1.25, 0]).align_to([-4.6, 0, 0], LEFT)
            objs.add(row)
        self.say("가방에 넣을 준비물을 세어 볼까요?", "내일 학교에 가져갈 준비물을 챙겨요. 가방에 넣기 전에 몇 개인지 세어 볼까요?")
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in objs], lag_ratio=0.3), run_time=1.4)
        pencils = objs[2][1]
        nums = VGroup()
        self.say("하나씩 짚으며 세어요", "연필을 하나씩 짚으며 세어 봐요. 하나, 둘, 셋.")
        for k, d in enumerate(pencils):
            n = T(NATIVE[k], 44, BLUE).next_to(d, DOWN, buff=0.2)
            nums.add(n)
            self.play(Indicate(d, scale_factor=1.3, color=GREEN), FadeIn(n), run_time=0.55)
        big = T("3", 150, BLUE).move_to([4.3, -0.8, 0])
        self.say(f"마지막에 센 수 {b('셋')} → {b('3')}", "마지막에 센 수가 셋이니까, 연필은 3자루예요. 숫자 3으로 나타내요.")
        self.play(Write(big), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def five(self):
        self.section("1부터 5까지")
        cols = VGroup()
        for k in range(5):
            ds = dots(k + 1, RED, cols=1, step=0.5, r=0.2)
            ds.rotate(0)  # 위에서 아래로 쌓음
            col = VGroup(T(str(k + 1), 84, BLUE), ds, T(NATIVE[k], 38, INK), T(SINO[k], 38, ORANGE)).arrange(DOWN, buff=0.22)
            cols.add(col)
        cols.arrange(RIGHT, buff=1.0, aligned_edge=UP).move_to([0, 0.2, 0])
        self.say("1, 2, 3, 4, 5를 쓰고 읽어요", "1부터 5까지 수를 알아볼까요? 구슬이 하나씩 늘어날 때마다 수도 1씩 커져요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.35), run_time=2.4)
        self.say(f"{b('하나, 둘')} … 또는 {o('일, 이')} …", "수는 두 가지로 읽어요. 하나, 둘, 셋, 넷, 다섯. 또 일, 이, 삼, 사, 오.")
        for c in cols:
            self.play(Indicate(c[2], color=BLUE, scale_factor=1.2), Indicate(c[3], color=ORANGE, scale_factor=1.2), run_time=0.4)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def pick(self):
        self.section("수만큼 들어 보기")
        n = T("4", 170, BLUE).move_to([-4.2, 0.4, 0])
        self.say(f"{b('4')}만큼 연결 모형을 들어요", "이번에는 수를 보고 그만큼 물건을 들어 볼까요? 4만큼 연결 모형을 들어 봐요.")
        self.play(Write(n), run_time=0.6)
        cs = cubes(4, GREEN, s=0.9).move_to([1.6, 0.4, 0])
        cnt = VGroup()
        for k, c in enumerate(cs):
            t = T(NATIVE[k], 44, GREEN).next_to(c, DOWN, buff=0.25)
            cnt.add(t)
            self.play(FadeIn(c, shift=DOWN * 0.3), FadeIn(t), run_time=0.5)
        ok = M(f"하나, 둘, 셋, 넷 → {g('4개')}", 56).move_to([0, -2.0, 0])
        self.say(f"넷에서 멈추면 {g('4개')}", "하나, 둘, 셋, 넷. 넷에서 멈추면 4개를 든 거예요.")
        self.play(FadeIn(ok), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        ds = VGroup(*[dot(c, 0.42) for c in [RED, BLUE, RED, GREEN]]).arrange(RIGHT, buff=0.8).move_to([0, 1.0, 0])
        q = M(f"구슬은 {b('몇 개')}일까요?", 64).move_to([0, -0.8, 0])
        self.say("구슬은 몇 개일까요?", "해 볼까요? 구슬을 하나씩 짚으며 세어 보세요. 모두 몇 개일까요?")
        self.play(FadeIn(ds, lag_ratio=0.2), FadeIn(q), run_time=0.9)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        nums = VGroup(*[T(NATIVE[k], 44, BLUE).next_to(d, UP, buff=0.25) for k, d in enumerate(ds)])
        a = M(f"하나, 둘, 셋, 넷 → {g('4개')}", 60).move_to([0, -2.0, 0])
        self.say(f"{g('4개')}", "하나, 둘, 셋, 넷. 마지막에 센 수가 넷이니까 4개예요. 색이 달라도 모두 함께 세어요.")
        self.play(LaggedStart(*[FadeIn(n) for n in nums], lag_ratio=0.3), run_time=1.2)
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()

    def mine(self):
        self.section("내 필통 속 물건")
        case = RoundedRectangle(width=9.0, height=2.6, corner_radius=0.4, stroke_color=INK, stroke_width=5, fill_color="#FFFFFF", fill_opacity=0.6).move_to([0, 0.9, 0])
        items = VGroup(*[Rectangle(width=0.22, height=1.7, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)
                         for c in [ORANGE, BLUE, GREEN, RED, PURPLE]]).arrange(RIGHT, buff=0.75).move_to(case)
        self.say("내 필통에는 색연필이 몇 자루?", "이번에는 내 필통 속 물건을 세어 볼까요? 필통에 색연필이 들어 있어요. 몇 자루일까요?")
        self.play(FadeIn(case), LaggedStart(*[FadeIn(i, shift=DOWN * 0.2) for i in items], lag_ratio=0.15), run_time=1.2)
        for k, it in enumerate(items):
            n = T(NATIVE[k], 44, BLUE).next_to(it, DOWN, buff=0.55)
            self.play(Indicate(it, scale_factor=1.15, color=GREEN), FadeIn(n), run_time=0.5)
        t = M(f"다섯 → {b('5')}자루", 64).move_to([0, -2.0, 0])
        self.say(f"다섯 → {b('5')}", "하나, 둘, 셋, 넷, 다섯. 색연필은 5자루예요. 숫자 5로 써요. 여러분 필통 속 물건도 세어 보세요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice2(self):
        self.section("해 볼까요? 2")
        n = T("3", 140, BLUE).move_to([-4.3, 0.6, 0])
        groups = VGroup(*[dots(k, c, cols=k, step=0.6, r=0.24) for k, c in [(2, RED), (3, GREEN), (5, ORANGE)]])
        for k, gr in enumerate(groups):
            gr.move_to([1.6, 1.6 - k * 1.25, 0])
        labs = VGroup(*[T(x, 44, INK).next_to(groups[k], LEFT, buff=0.6) for k, x in enumerate(["가", "나", "다"])])
        q = M(f"{b('3')}만큼 있는 것은 어느 것일까요?", 56).move_to([0, -2.1, 0])
        self.say("3만큼 있는 것은?", "하나 더 해 볼까요? 숫자 3만큼 구슬이 있는 것은 가, 나, 다 가운데 어느 것일까요?")
        self.play(Write(n), FadeIn(groups), FadeIn(labs), FadeIn(q), run_time=1.0)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(VGroup(labs[1], groups[1]), color=GREEN, buff=0.15)
        self.say(f"{g('나')}: 하나, 둘, 셋", "나예요. 초록 구슬을 세면 하나, 둘, 셋. 3만큼 있어요.")
        self.play(Create(box), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
