"""「수학 원리 돋보기」 1학년 37화 — □, △, ○ 모양 (1-2 3단원 모양과 시각 2~4차시, 화 코드 1-2-3-a)

교실에서 □, △, ○ 모양 찾아 같은 모양끼리 모으기·이름 짓기 → 본뜨기·찍기로 특징(곧은 선·뾰족한 곳 4개/3개, 둥근 선)
→ 몸으로 모양 만들기 → □, △, ○ 모양으로 그림 꾸미기(집·물고기) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, Dot, FadeIn, FadeOut, Indicate, LaggedStart, Polygon, Rectangle, Square,
                   SurroundingRectangle, Triangle, VGroup, Write)
import numpy as np

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, box3d, cyl


def sq(s=1.0, c=ORANGE):
    return Square(s, fill_color=c, fill_opacity=0.85, stroke_color=INK, stroke_width=4)


def tri(s=1.0, c=BLUE):
    return Triangle(fill_color=c, fill_opacity=0.85, stroke_color=INK, stroke_width=4).scale(s * 0.7)


def cir(s=1.0, c=GREEN):
    return Circle(radius=0.55 * s, fill_color=c, fill_opacity=0.85, stroke_color=INK, stroke_width=4)


NAMES = [("□ 모양", ORANGE), ("△ 모양", BLUE), ("○ 모양", GREEN)]


class G1Ep37(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 37
    EP_TITLE = "□, △, ○ 모양"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.find()
        self.trace()
        self.features()
        self.body()
        self.draw()
        self.practice()
        self.practice2()
        self.closing(f"{o('□')}: 곧은 선, 뾰족한 곳 4개 · {b('△')}: 곧은 선, 뾰족한 곳 3개\n{g('○')}: 둥근 선, 뾰족한 곳이 없어요",
                     next_preview="1학년 38화 · 몇 시")
        self.wait(0.5)

    def find(self):
        self.section("교실에서 찾은 모양")
        items = [(sq(1.0), "액자"), (tri(1.0), "삼각자"), (cir(1.0), "시계"), (sq(0.8, YELLOW), "공책"), (tri(0.8, PURPLE), "옷걸이"), (cir(0.8, RED), "단추")]
        objs = VGroup(*[VGroup(s_, T(n, 34, INK)).arrange(DOWN, buff=0.2) for s_, n in items]).arrange(RIGHT, buff=0.6).move_to([0, 1.4, 0])
        self.say("교실에서 모양을 찾아요", "교실에서 여러 가지 모양을 찾았어요. 액자, 삼각자, 시계, 공책, 옷걸이, 단추.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in objs], lag_ratio=0.15), run_time=1.4)
        groups = VGroup(*[VGroup(objs[k][0].copy(), objs[k + 3][0].copy()).arrange(RIGHT, buff=0.3) for k in range(3)]).arrange(RIGHT, buff=1.4).move_to([0, -0.9, 0])
        names = VGroup(*[T(NAMES[k][0], 40, NAMES[k][1]).next_to(groups[k], DOWN, buff=0.2) for k in range(3)])
        self.say("같은 모양끼리 모아요", "같은 모양끼리 모아 볼까요? 네모 모양, 세모 모양, 동그라미 모양으로 이름을 지어요.")
        self.play(FadeIn(groups, lag_ratio=0.2), run_time=1.0)
        self.play(FadeIn(names, lag_ratio=0.3), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def trace(self):
        self.section("본뜨기와 찍기")
        b1 = box3d(1.4, 1.4, 0.5, ORANGE).move_to([-4.4, 1.0, 0])
        b2 = VGroup(tri(1.4, BLUE)).move_to([-0.4, 1.0, 0])
        b3 = cyl(1.2, 1.2, GREEN).move_to([3.6, 1.0, 0])
        self.say("물건의 바닥을 본떠요", "물건의 바닥을 종이에 대고 본뜨거나, 고무찰흙에 꾹 찍어 볼까요?")
        self.play(FadeIn(b1), FadeIn(b2), FadeIn(b3), run_time=0.7)
        prints = VGroup(Square(1.3, stroke_color=ORANGE, stroke_width=7).move_to([-4.4, -1.1, 0]),
                        tri(1.3).set_fill(opacity=0).set_stroke(BLUE, 7).move_to([-0.4, -1.1, 0]),
                        Circle(radius=0.6, stroke_color=GREEN, stroke_width=7).move_to([3.6, -1.1, 0]))
        self.play(LaggedStart(*[Create(p_) for p_ in prints], lag_ratio=0.4), run_time=1.4)
        self.say("□, △, ○ 모양이 나와요", "상자를 찍으면 네모, 세모 블록을 찍으면 세모, 둥근 통을 찍으면 동그라미 모양이 나와요.")
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def features(self):
        self.section("모양의 특징")
        shapes = VGroup(sq(1.6), tri(1.8), cir(1.5)).arrange(RIGHT, buff=1.6).move_to([0, 1.0, 0])
        self.play(FadeIn(shapes), run_time=0.5)
        sqp = shapes[0].get_vertices()
        trp = shapes[1].get_vertices()
        dots_sq = VGroup(*[Dot(p_, radius=0.12, color=RED) for p_ in sqp])
        dots_tr = VGroup(*[Dot(p_, radius=0.12, color=RED) for p_ in trp])
        f1 = M(f"곧은 선 · 뾰족한 곳 {o('4개')}", 40).next_to(shapes[0], DOWN, buff=0.4)
        f2 = M(f"곧은 선 · 뾰족한 곳 {b('3개')}", 40).next_to(shapes[1], DOWN, buff=0.4)
        f3 = M(f"{g('둥근 선')} · 뾰족한 곳 없음", 40).next_to(shapes[2], DOWN, buff=0.4)
        self.say("□는 뾰족한 곳 4개", "네모 모양은 곧은 선으로 되어 있고, 뾰족한 곳이 4개예요.")
        self.play(FadeIn(dots_sq, lag_ratio=0.2), FadeIn(f1), run_time=0.8)
        self.say("△는 뾰족한 곳 3개", "세모 모양도 곧은 선으로 되어 있고, 뾰족한 곳이 3개예요.")
        self.play(FadeIn(dots_tr, lag_ratio=0.2), FadeIn(f2), run_time=0.8)
        self.say("○는 둥근 선", "동그라미 모양은 둥근 선으로 되어 있고, 뾰족한 곳이 없어요.")
        self.play(Indicate(shapes[2], color=GREEN), FadeIn(f3), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def body(self):
        self.section("몸으로 만들기")
        def arm_square():
            return Square(1.6, stroke_color=ORANGE, stroke_width=12)
        sqb = arm_square().move_to([-4.2, 0.6, 0])
        trb = Triangle(stroke_color=BLUE, stroke_width=12).scale(1.0).move_to([0, 0.6, 0])
        cib = Circle(radius=0.85, stroke_color=GREEN, stroke_width=12).move_to([4.2, 0.6, 0])
        labs = VGroup(T("친구 넷이 팔로 □", 34, INK).next_to(sqb, DOWN, buff=0.3), T("셋이 팔로 △", 34, INK).next_to(trb, DOWN, buff=0.3),
                      T("두 팔을 둥글게 ○", 34, INK).next_to(cib, DOWN, buff=0.3))
        self.say("몸으로 모양을 표현해요", "친구들과 몸으로 모양을 만들어 볼까요? 넷이 팔을 뻗어 네모, 셋이 모여 세모, 두 팔을 머리 위로 둥글게 하면 동그라미.")
        self.play(LaggedStart(*[Create(x) for x in (sqb, trb, cib)], lag_ratio=0.4), FadeIn(labs), run_time=1.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def draw(self):
        self.section("모양으로 꾸미기")
        house = VGroup(sq(1.8, ORANGE).move_to([-3.6, -0.2, 0]), tri(2.6, RED).move_to([-3.6, 1.3, 0]), cir(0.5, YELLOW).move_to([-3.6, -0.2, 0]))
        fish = VGroup(cir(1.3, BLUE).move_to([2.6, 0.5, 0]), tri(1.2, PURPLE).rotate(-np.pi / 2).move_to([4.0, 0.5, 0]), Dot([2.2, 0.75, 0], radius=0.08, color=INK))
        self.say("□, △, ○로 그림을 꾸며요", "네모, 세모, 동그라미 모양으로 그림을 꾸며 볼까요? 네모와 세모로 집을, 동그라미와 세모로 물고기를 만들었어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.3) for x in house], lag_ratio=0.3), run_time=1.2)
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.3) for x in fish], lag_ratio=0.3), run_time=1.2)
        t = M(f"집: □ 1개, △ 1개, ○ 1개 · 물고기: ○ 1개, △ 1개", 44).move_to([0, -1.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"뾰족한 곳이 {b('3개')}인 모양은?", 64).move_to([0, 1.8, 0])
        opts = VGroup(sq(1.2), tri(1.4), cir(1.1)).arrange(RIGHT, buff=1.6).move_to([0, 0.1, 0])
        self.say("뾰족한 곳이 3개인 모양은?", "해 볼까요? 뾰족한 곳이 3개인 모양은 무엇일까요?")
        self.play(FadeIn(q), FadeIn(opts), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(opts[1], color=GREEN, buff=0.15)
        a = M(f"{b('△ 모양')}", 64).move_to([0, -1.8, 0])
        self.say(f"{b('세모 모양')}", "세모 모양이에요. 뾰족한 곳이 3개, 곧은 선이 3개예요.")
        self.play(Create(box), FadeIn(a), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"곧은 선이 하나도 없는 모양은?", 64).move_to([0, 1.8, 0])
        opts = VGroup(sq(1.2), tri(1.4), cir(1.1)).arrange(RIGHT, buff=1.6).move_to([0, 0.1, 0])
        self.say("곧은 선이 없는 모양은?", "하나 더 해 볼까요? 곧은 선이 하나도 없는 모양은 무엇일까요?")
        self.play(FadeIn(q), FadeIn(opts), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(opts[2], color=GREEN, buff=0.15)
        a = M(f"{g('○ 모양')} (둥근 선)", 64).move_to([0, -1.8, 0])
        self.say(f"{g('동그라미 모양')}", "동그라미 모양이에요. 둥근 선으로만 되어 있어요.")
        self.play(Create(box), FadeIn(a), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
