"""「수학 원리 돋보기」 2학년 24화 — 묶어 세기와 뛰어 세기 (2-1 6단원 곱셈 2~3차시, 화 코드 2-1-6-a)

딸기 12개를 여러 방법으로 세기(하나씩·뛰어 세기·묶어 세기) → 2씩, 3씩, 4씩 묶어 세기
→ '몇씩 몇 묶음'으로 나타내기 → 뛰어 세기와 연결(수직선) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Arrow, Circle, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon,
                   Rectangle, RoundedRectangle, Square, SurroundingRectangle, Transform, Triangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import (LowScene, RED, PURPLE, YELLOW, blocks, bar, cube, cubes, dot, dots, flat100, kid, number_line, poly, ruler, stick10,
                    tens_ones, unit1)


class G2Ep24(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 24
    EP_TITLE = "묶어 세기와 뛰어 세기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.ways()
        self.groups()
        self.phrase()
        self.jump()
        self.practice()
        self.qa("해 볼까요? 2", "5씩 4묶음은 모두 몇 개일까요?", "5씩 4묶음은?", "하나 더 해 볼까요? 5씩 4묶음은 모두 몇 개일까요?",
                f"5, 10, 15, {g('20')}", f"{g('20')}개", "5씩 뛰어 세면 5, 10, 15, 20. 모두 20개예요.", qsize=66, last=True)
        self.closing(f"여러 개는 {b('몇씩 묶어')} 세면 빠르고 정확해요\n2씩 6묶음 → 2, 4, 6, 8, 10, 12",
                     next_preview="2학년 25화 · 몇 배와 곱셈식")
        self.wait(0.5)

    def berries(self, n=12, cols=6):
        return dots(n, RED, cols=cols, step=0.8, r=0.28)

    def ways(self):
        self.section("여러 가지 방법으로 세기")
        ds = self.berries().move_to([-2.6, 0.9, 0])
        self.say("딸기는 몇 개?", "딸기가 몇 개인지 세어 볼까요? 하나씩 세면 하나, 둘, 셋 … 시간이 오래 걸리고 헷갈릴 수 있어요.")
        self.play(FadeIn(ds, lag_ratio=0.05), run_time=0.8)
        for k in range(12):
            self.play(Indicate(ds[k], scale_factor=1.3), run_time=0.12)
        t = M(f"하나씩 · {b('뛰어 세기')} · {o('묶어 세기')}", 50).move_to([3.0, 0.9, 0])
        self.say("더 빠른 방법", "뛰어 세기나 묶어 세기를 하면 더 빨리 셀 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def groups(self):
        self.section("2씩, 3씩, 4씩 묶기")
        res = []
        for k, (step, col) in enumerate([(2, BLUE), (3, GREEN), (4, ORANGE)]):
            ds = dots(12, RED, cols=12, step=0.42, r=0.15)
            ds.move_to([-1.6, 1.6 - k * 1.3, 0])
            boxes = VGroup(*[SurroundingRectangle(VGroup(*ds[i:i + step]), color=col, buff=0.06, corner_radius=0.1) for i in range(0, 12, step)])
            lab = M(f"{step}씩 {12 // step}묶음", 44).move_to([4.2, 1.6 - k * 1.3, 0])
            res.append((ds, boxes, lab))
        self.say("여러 가지로 묶어요", "딸기 12개를 2씩 묶으면 6묶음, 3씩 묶으면 4묶음, 4씩 묶으면 3묶음이에요.")
        for ds, boxes, lab in res:
            self.play(FadeIn(ds), run_time=0.3)
            self.play(LaggedStart(*[Create(b_) for b_ in boxes], lag_ratio=0.15), FadeIn(lab), run_time=0.8)
        t = M("어떻게 묶어도 모두 12개", 50).move_to([0, -2.0, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def phrase(self):
        self.section("몇씩 몇 묶음")
        grp = VGroup(*[VGroup(*[dot(PURPLE, 0.22) for _ in range(3)]).arrange(RIGHT, buff=0.15) for _ in range(5)]).arrange(RIGHT, buff=0.55).move_to([0, 1.3, 0])
        boxes = VGroup(*[SurroundingRectangle(g_, color=GREEN, buff=0.1, corner_radius=0.12) for g_ in grp])
        self.say("3씩 5묶음", "포도알이 3개씩 다섯 묶음 있어요. 이것을 3씩 5묶음이라고 말해요.")
        self.play(FadeIn(grp), Create(boxes), run_time=0.8)
        t = M(f"{b('3씩')} {o('5묶음')}", 80).move_to([0, -0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        t2 = M("한 묶음에 몇 개인지 · 묶음이 몇 개인지", 46).move_to([0, -1.5, 0])
        self.say("두 가지를 말해요", "한 묶음에 몇 개인지와 묶음이 몇 개인지를 함께 말하는 거예요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def jump(self):
        self.section("뛰어 세기와 이어 보기")
        nl = number_line(15, -6.0, 6.0, 0.5, 3, 30)
        self.say("3씩 뛰어 세기", "3씩 5묶음은 모두 몇 개일까요? 수직선에서 3씩 뛰어 세어 봐요. 3, 6, 9, 12, 15.")
        self.play(Create(nl[0]), FadeIn(nl[1]), FadeIn(nl[2]), run_time=0.7)
        from manim import ArcBetweenPoints
        for k in range(5):
            arc = ArcBetweenPoints([nl.x(3 * k), 0.6, 0], [nl.x(3 * k + 3), 0.6, 0], angle=-1.4, color=BLUE, stroke_width=5)
            self.play(Create(arc), FadeIn(T(str(3 * k + 3), 34, BLUE).move_to([nl.x(3 * k + 3), 1.6, 0])), run_time=0.4)
        t = M(f"3씩 5묶음 → {g('15')}", 64).move_to([0, -1.3, 0])
        self.say(f"{g('15')}", "다섯 번 뛰었더니 15. 3씩 5묶음은 모두 15개예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        grp = VGroup(*[VGroup(*[dot(ORANGE, 0.2) for _ in range(4)]).arrange(RIGHT, buff=0.12) for _ in range(4)]).arrange(RIGHT, buff=0.5).move_to([0, 1.4, 0])
        boxes = VGroup(*[SurroundingRectangle(g_, color=GREEN, buff=0.1, corner_radius=0.12) for g_ in grp])
        q = M(f"{o('□')}씩 {o('□')}묶음이고 모두 몇 개일까요?", 56).move_to([0, -0.2, 0])
        self.say("몇씩 몇 묶음?", "해 볼까요? 귤이 몇씩 몇 묶음이고, 모두 몇 개일까요?")
        self.play(FadeIn(grp), Create(boxes), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"4씩 4묶음 → 4, 8, 12, {g('16')}", 60).move_to([0, -1.3, 0])
        self.say(f"{g('16')}개", "4씩 4묶음이에요. 4씩 뛰어 세면 4, 8, 12, 16. 모두 16개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)
