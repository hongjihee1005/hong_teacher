"""「수학 원리 돋보기」 2학년 6화 — 삼각형·사각형·원 (2-1 2단원 여러 가지 도형 2~4차시, 화 코드 2-1-2-a)

그림 속 △·□·○ 본떠 그리기 → 삼각형(곧은 선 3개, 변·꼭짓점 3개), 삼각형이 아닌 것
→ 사각형(변·꼭짓점 4개) → 원(곧은 선·꼭짓점 없음, 컵으로 그리기) → 생활 속에서 왜 이 모양일까 / 해 볼까요 2문제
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


def tri(pts=((-1.0, -0.8), (1.1, -0.8), (0.2, 0.9)), col=BLUE):
    return poly(pts, col, 0.35)


def labels_vs(S, shape, n, col):
    """변(굵게)·꼭짓점(점) 보여 주기"""
    vs = shape.get_vertices()
    dots_ = VGroup(*[Circle(radius=0.1, fill_color=RED, fill_opacity=1, stroke_width=0).move_to(v) for v in vs])
    sides = VGroup(*[Line(vs[k], vs[(k + 1) % n], color=col, stroke_width=10) for k in range(n)])
    return sides, dots_


class G2Ep06(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 6
    EP_TITLE = "삼각형·사각형·원"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.find()
        self.triangle()
        self.not_tri()
        self.square()
        self.circle()
        self.life()
        self.qa("해 볼까요?", f"사각형의 변은 {o('□')}개, 꼭짓점은 {o('□')}개", "변과 꼭짓점의 수",
                "해 볼까요? 사각형에는 변이 몇 개, 꼭짓점이 몇 개 있을까요?",
                f"변 {g('4')}개 · 꼭짓점 {g('4')}개", f"{g('4')}개, {g('4')}개", "사각형은 곧은 선 4개로 둘러싸여 있어요. 변도 4개, 꼭짓점도 4개예요.", qsize=62)
        self.practice2()
        self.closing(f"곧은 선 3개면 {b('삼각형')}, 4개면 {o('사각형')}\n곧은 선과 꼭짓점이 없이 둥근 모양은 {g('원')}이에요",
                     next_preview="2학년 7화 · 칠교 조각에서 삼각형·사각형 찾기")
        self.wait(0.5)

    def find(self):
        self.section("그림 속 모양 찾기")
        house = VGroup(poly([(-1.4, 0), (1.4, 0), (0, 1.3)], RED, 0.5), Rectangle(width=2.4, height=1.8, fill_color=YELLOW, fill_opacity=0.6, stroke_color=INK, stroke_width=4).move_to([0, -0.9, 0]),
                       Circle(radius=0.35, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([0, -0.6, 0])).move_to([-3.2, 0.8, 0])
        sun = Circle(radius=0.6, fill_color="#F7C948", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([1.2, 1.8, 0])
        tree = VGroup(poly([(-0.8, 0), (0.8, 0), (0, 1.6)], GREEN, 0.7), Rectangle(width=0.3, height=0.7, fill_color="#8B5A2B", fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([0, -0.35, 0])).move_to([3.8, 0.4, 0])
        self.say("△, □, ○ 모양", "그림 속에서 세모, 네모, 동그라미 모양을 찾아볼까요? 지붕과 나무는 세모, 벽은 네모, 창문과 해는 동그라미예요.")
        self.play(FadeIn(house), FadeIn(sun), FadeIn(tree), run_time=0.8)
        self.wait(0.6)
        t = M("투명 종이를 대고 본떠 그려 봐요", 50).move_to([0, -1.6, 0])
        self.say("본떠 그리기", "투명한 종이를 대고 테두리를 따라 그리면 모양을 그대로 본뜰 수 있어요.")
        self.play(FadeIn(t), Indicate(house[0], color=BLUE), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def triangle(self):
        self.section("삼각형")
        sh = tri().scale(1.3).move_to([-2.8, 0.7, 0])
        self.say("삼각형", "지붕을 본뜬 모양처럼 곧은 선 3개로 둘러싸인 도형을 삼각형이라고 해요.")
        self.play(Create(sh), run_time=0.8)
        sides, ds = labels_vs(self, sh, 3, BLUE)
        t = M(f"{b('변')}: 곧은 선 · {o('꼭짓점')}: 두 곧은 선이 만나는 점", 44).move_to([0, -1.5, 0])
        self.say("변과 꼭짓점", "도형의 곧은 선을 변, 두 곧은 선이 만나는 점을 꼭짓점이라고 해요.")
        self.play(Create(sides), FadeIn(ds), FadeIn(t), run_time=0.8)
        t2 = M(f"변 {b('3')}개\n꼭짓점 {o('3')}개", 60).move_to([2.8, 0.7, 0])
        self.say("변 3개, 꼭짓점 3개", "삼각형은 변이 3개, 꼭짓점이 3개예요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def not_tri(self):
        self.section("삼각형일까요?")
        from manim import ArcBetweenPoints
        a = VGroup(Line([-0.9, -0.7, 0], [0.9, -0.7, 0], color=INK, stroke_width=6), Line([0.9, -0.7, 0], [0, 0.8, 0], color=INK, stroke_width=6),
                   Line([0, 0.8, 0], [-0.7, -0.3, 0], color=INK, stroke_width=6)).move_to([-4.0, 0.9, 0])
        c = VGroup(Line([-0.9, -0.7, 0], [0.9, -0.7, 0], color=INK, stroke_width=6), ArcBetweenPoints([0.9, -0.7, 0], [0, 0.8, 0], angle=0.8, color=INK, stroke_width=6),
                   Line([0, 0.8, 0], [-0.9, -0.7, 0], color=INK, stroke_width=6)).move_to([0, 0.9, 0])
        d = tri(col=GREEN).move_to([4.0, 0.9, 0])
        a.scale(1.3); c.scale(1.3); d.scale(1.3)
        la = T("끊어졌어요", 38, RED).next_to(a, DOWN, buff=0.3)
        lc = T("굽은 선", 38, RED).next_to(c, DOWN, buff=0.3)
        ld = T("삼각형", 38, GREEN).next_to(d, DOWN, buff=0.3)
        self.say("삼각형이 아닌 것", "이 셋 중에서 삼각형은 무엇일까요? 첫째는 선이 끊어져 있고, 둘째는 굽은 선이 있어서 삼각형이 아니에요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(d), run_time=0.6)
        self.play(FadeIn(la), FadeIn(lc), run_time=0.5)
        self.say("곧은 선 3개로 둘러싸여야", "곧은 선 3개로 빈틈없이 둘러싸인 셋째만 삼각형이에요.")
        self.play(FadeIn(ld), Indicate(d, color=GREEN), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def square(self):
        self.section("사각형")
        sh = poly([(-1.3, -0.8), (1.4, -0.8), (1.0, 0.9), (-1.0, 0.9)], ORANGE, 0.35).move_to([-2.8, 0.7, 0])
        self.say("사각형", "곧은 선 4개로 둘러싸인 도형을 사각형이라고 해요.")
        self.play(Create(sh), run_time=0.8)
        sides, ds = labels_vs(self, sh, 4, ORANGE)
        t2 = M(f"변 {o('4')}개\n꼭짓점 {o('4')}개", 60).move_to([2.8, 0.7, 0])
        self.say("변 4개, 꼭짓점 4개", "사각형은 변이 4개, 꼭짓점이 4개예요. 도형판에 고무줄을 걸어 여러 가지 사각형을 만들어 볼 수 있어요.")
        self.play(Create(sides), FadeIn(ds), FadeIn(t2), run_time=0.8)
        more = VGroup(poly([(0, 0), (1.2, 0), (1.2, 0.8), (0, 0.8)], ORANGE, 0.3), poly([(0, 0), (1.4, 0), (1.0, 0.9), (0.2, 0.9)], ORANGE, 0.3),
                      poly([(0, 0.4), (0.6, 0), (1.2, 0.4), (0.6, 1.0)], ORANGE, 0.3)).arrange(RIGHT, buff=0.6).move_to([0, -1.4, 0])
        self.play(FadeIn(more, lag_ratio=0.3), run_time=0.9)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def circle(self):
        self.section("원")
        cup = VGroup(Rectangle(width=1.2, height=1.4, fill_color=BLUE, fill_opacity=0.5, stroke_color=INK, stroke_width=3),
                     Circle(radius=0.6, stroke_color=INK, stroke_width=3).stretch(0.3, 1).shift(UP * 0.7)).move_to([-4.9, 0.8, 0])
        c = Circle(radius=1.1, fill_color=GREEN, fill_opacity=0.3, stroke_color=INK, stroke_width=5).move_to([-2.2, 0.8, 0])
        self.say("원", "컵의 바닥을 대고 따라 그리면 이런 모양이 돼요. 이렇게 둥근 모양의 도형을 원이라고 해요.")
        self.play(FadeIn(cup), run_time=0.5)
        self.play(Create(c), run_time=1.0)
        t = M(f"곧은 선 {g('없음')} · 꼭짓점 {g('없음')}\n어느 쪽에서 보아도 똑같이 둥글어요", 42).move_to([2.9, 0.8, 0])
        self.say("곧은 선과 꼭짓점이 없어요", "원에는 곧은 선도, 꼭짓점도 없어요. 어느 쪽에서 보아도 똑같이 둥근 모양이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def life(self):
        self.section("생활 속 도형")
        items = VGroup(
            VGroup(poly([(-0.7, -0.6), (0.7, -0.6), (0, 0.6)], YELLOW, 0.9), T("!", 40, INK)),
            VGroup(Rectangle(width=1.3, height=1.0, fill_color="#BFE3F5", fill_opacity=1, stroke_color=INK, stroke_width=4), Line([0, -0.5, 0], [0, 0.5, 0], color=INK, stroke_width=3)),
            VGroup(Circle(radius=0.6, fill_color=INK, fill_opacity=1, stroke_width=0), Circle(radius=0.25, fill_color="#BBBBBB", fill_opacity=1, stroke_width=0)))
        items[0][1].move_to(items[0][0]).shift(DOWN * 0.15)
        items.arrange(RIGHT, buff=2.0).move_to([0, 1.0, 0])
        labs = VGroup(T("표지판", 38, INK), T("창문", 38, INK), T("바퀴", 38, INK))
        for k in range(3):
            labs[k].next_to(items[k], DOWN, buff=0.3)
        self.say("왜 이 모양일까요?", "생활 속에서도 이 도형들을 찾을 수 있어요. 바퀴는 왜 원 모양일까요?")
        self.play(FadeIn(items, lag_ratio=0.2), FadeIn(labs), run_time=0.9)
        t = M(f"바퀴가 {g('원')}이라 꼭짓점 없이 부드럽게 굴러가요", 50).move_to([0, -1.5, 0])
        self.say("원이라 잘 굴러가요", "원에는 꼭짓점이 없어서 덜컹거리지 않고 부드럽게 굴러가요. 그래서 바퀴는 원 모양이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice2(self):
        self.section("해 볼까요? 2")
        from manim import ArcBetweenPoints
        s1 = poly([(-0.8, -0.6), (0.8, -0.6), (0.0, 0.7)], BLUE, 0.3)
        s2 = poly([(-0.8, -0.6), (0.8, -0.6), (0.8, 0.6), (-0.8, 0.6)], BLUE, 0.3)
        s3 = VGroup(Line([-0.8, -0.6, 0], [0.8, -0.6, 0], color=INK, stroke_width=6), ArcBetweenPoints([0.8, -0.6, 0], [-0.8, -0.6, 0], angle=-2.2, color=INK, stroke_width=6))
        s4 = poly([(-0.9, -0.6), (0.9, -0.6), (-0.2, 0.7)], BLUE, 0.3)
        s3 = VGroup(Line([-0.8, -0.5, 0], [0.8, -0.5, 0], color=INK, stroke_width=6), ArcBetweenPoints([0.8, -0.5, 0], [-0.8, -0.5, 0], angle=2.6, color=INK, stroke_width=6))
        sh = VGroup(s1, s2, s3, s4).arrange(RIGHT, buff=1.1).move_to([0, 1.7, 0])
        nums = VGroup(*[T(f"{'①②③④'[k]}", 44, INK).move_to([sh[k].get_x(), 0.5, 0]) for k in range(4)])
        q = M("삼각형을 모두 고르세요", 58).move_to([0, -0.4, 0])
        self.say("삼각형을 모두 고르세요", "하나 더 해 볼까요? 삼각형을 모두 골라 보세요.")
        self.play(FadeIn(sh), FadeIn(nums), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('①, ④')} (③은 굽은 선이 있어요)", 54).move_to([0, -1.4, 0])
        self.say(f"{g('①, ④')}", "곧은 선 3개로 둘러싸인 1번과 4번이 삼각형이에요. 2번은 사각형, 3번은 굽은 선이 있어서 삼각형이 아니에요.")
        self.play(FadeIn(a), Indicate(s1, color=GREEN), Indicate(s4, color=GREEN), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
