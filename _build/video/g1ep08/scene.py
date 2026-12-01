"""「수학 원리 돋보기」 1학년 8화 — 같은 모양끼리 모아 보자 (1-1 2단원 여러 가지 모양 5~6차시, 화 코드 1-1-2-b)

그림에서 같은 모양 찾아 ○ 하기 → 그림 카드로 똑같은 모양 찾기 → 여러 물건을 세 모양으로 분류하기
→ 모양의 일부분만 보고 어떤 모양인지 알아맞히기 → 모양과 특징 잇기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rectangle, RoundedRectangle,
                   SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, PAPER, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, ball, box3d, cyl

NAMES = [("상자 모양", ORANGE), ("둥근기둥 모양", BLUE), ("공 모양", GREEN)]


def shape(kind, s=1.0):
    if kind == 0:
        return box3d(1.4 * s, 1.0 * s, 0.5 * s, ORANGE)
    if kind == 1:
        return cyl(0.95 * s, 1.35 * s, BLUE)
    return ball(0.6 * s, GREEN)


class G1Ep08(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 8
    EP_TITLE = "같은 모양끼리 모아 보자"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.circle_it()
        self.sort()
        self.peek()
        self.match()
        self.practice()
        self.practice2()
        self.closing(f"모양을 볼 때는 {b('평평한지, 둥근지, 뾰족한지')}를 살펴요\n색이나 크기가 달라도 모양이 같으면 같은 모양",
                     next_preview="1학년 9화 · 모으기와 가르기")
        self.wait(0.5)

    def circle_it(self):
        self.section("같은 모양에 ○ 하기")
        kinds = [1, 0, 2, 1, 2, 0, 1, 0]
        sizes = [0.7, 0.9, 0.6, 0.95, 0.85, 0.65, 0.8, 0.75]
        objs = VGroup(*[shape(k, s) for k, s in zip(kinds, sizes)]).arrange_in_grid(rows=2, buff=(0.9, 0.6)).move_to([0, 0.4, 0])
        self.say(f"{b('둥근기둥 모양')}을 모두 찾아 ○ 해요", "그림에서 둥근기둥 모양을 모두 찾아 동그라미를 해 볼까요? 크기가 달라도 모양이 같으면 같은 모양이에요.")
        self.play(FadeIn(objs, lag_ratio=0.1), run_time=1.0)
        self.wait(1.0)
        rings = VGroup(*[Circle(radius=max(objs[i].width, objs[i].height) * 0.68, color=RED, stroke_width=6).move_to(objs[i])
                         for i, k in enumerate(kinds) if k == 1])
        t = M(f"둥근기둥 모양은 {b('3개')}", 56).move_to([0, -2.2, 0])
        self.play(LaggedStart(*[Create(r) for r in rings], lag_ratio=0.3), run_time=1.2)
        self.say(f"모두 {b('3개')}", "큰 것, 작은 것 모두 위아래가 평평하고 옆이 둥근 둥근기둥 모양이에요. 모두 3개예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def sort(self):
        self.section("세 모양으로 나누기")
        items = [("주사위", 0), ("휴지", 1), ("야구공", 2), ("우유갑", 0), ("북", 1), ("수박", 2), ("상자", 0)]
        objs = VGroup()
        for nm, kind in items:
            objs.add(VGroup(shape(kind, 0.62), T(nm, 30, INK)).arrange(DOWN, buff=0.18))
        objs.arrange(RIGHT, buff=0.7).move_to([0, 1.9, 0])
        bins = VGroup()
        for k in range(3):
            r = RoundedRectangle(width=3.9, height=2.4, corner_radius=0.25, stroke_color=NAMES[k][1], stroke_width=5).move_to([-4.2 + k * 4.2, -1.2, 0])
            lab = T(NAMES[k][0], 34, NAMES[k][1]).next_to(r, UP, buff=0.08)
            bins.add(VGroup(r, lab))
        self.say("물건을 모양에 따라 나누어요", "여러 가지 물건을 상자 모양, 둥근기둥 모양, 공 모양으로 나누어 볼까요?")
        self.play(FadeIn(objs, lag_ratio=0.1), FadeIn(bins), run_time=1.2)
        cnt = [0, 0, 0]
        for (nm, kind), ob in zip(items, objs):
            k = cnt[kind]
            cnt[kind] += 1
            tgt = bins[kind][0].get_center() + RIGHT * (-1.1 + k * 1.1) + DOWN * 0.1
            self.play(ob[0].animate.scale(0.85).move_to(tgt), FadeOut(ob[1]), run_time=0.45)
        self.say("모양마다 몇 개일까요?", "상자 모양은 주사위, 우유갑, 선물 상자 3개. 둥근기둥 모양은 2개, 공 모양은 2개예요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def peek(self):
        self.section("일부분만 보고 알아맞히기")
        wall = Rectangle(width=13.0, height=1.9, fill_color=PAPER, fill_opacity=1, stroke_width=0).move_to([0, -0.15, 0])
        hidden = VGroup(*[shape(k, 1.0) for k in (0, 1, 2)]).arrange(RIGHT, buff=2.4).move_to([0, 0.3, 0])
        self.say("가려진 모양은 무엇일까요?", "모양이 벽 뒤에 숨어 위쪽만 보여요. 무슨 모양인지 알아맞혀 볼까요?")
        self.play(FadeIn(hidden), FadeIn(wall), run_time=0.8)
        self.wait(1.6)
        labs = VGroup(*[T(NAMES[k][0], 40, NAMES[k][1]).next_to(hidden[k], DOWN, buff=0.4) for k in range(3)])
        self.say("뾰족한 곳, 평평한 곳, 둥근 곳", "뾰족한 모서리가 보이면 상자 모양, 위가 평평하고 둥글면 둥근기둥 모양, 동그랗게만 보이면 공 모양이에요.")
        self.play(FadeOut(wall), run_time=0.6)
        self.play(FadeIn(labs, lag_ratio=0.3), run_time=0.9)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def match(self):
        self.section("모양과 특징 잇기")
        left = VGroup(*[VGroup(shape(k, 0.7), T(NAMES[k][0], 34, NAMES[k][1])).arrange(RIGHT, buff=0.3) for k in range(3)]).arrange(DOWN, buff=0.55, aligned_edge=LEFT).move_to([-3.8, 0.2, 0])
        feats = ["모든 부분이 둥글어요", "평평한 부분과 뾰족한 부분", "평평한 부분과 둥근 부분"]
        right = VGroup(*[T(f, 36, INK) for f in feats]).arrange(DOWN, buff=1.0, aligned_edge=LEFT).move_to([3.3, 0.2, 0])
        self.say("모양과 알맞은 특징을 이어요", "모양과 알맞은 특징을 선으로 이어 볼까요?")
        self.play(FadeIn(left), FadeIn(right), run_time=0.8)
        pairs = [(0, 1), (1, 2), (2, 0)]
        for a, bb in pairs:
            ln = Line(left[a].get_right() + RIGHT * 0.15, right[bb].get_left() + LEFT * 0.15, color=NAMES[a][1], stroke_width=6)
            self.play(Create(ln), run_time=0.6)
        self.say("상자-뾰족, 둥근기둥-평평과 둥긂, 공-모두 둥긂", "상자 모양은 평평한 부분과 뾰족한 부분, 둥근기둥 모양은 평평한 부분과 둥근 부분, 공 모양은 모든 부분이 둥글어요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        objs = VGroup(*[VGroup(shape(k, 0.8), T(nm, 36, INK)).arrange(DOWN, buff=0.25)
                        for k, nm in [(2, "테니스공"), (0, "책"), (1, "풀"), (0, "지우개")]]).arrange(RIGHT, buff=1.0).move_to([0, 0.9, 0])
        q = M(f"모양이 {o('다른 하나')}는 무엇일까요? (상자 모양이 아닌 것)", 50).move_to([0, -1.0, 0])
        self.say("상자 모양이 아닌 것은?", "해 볼까요? 테니스공, 책, 풀, 지우개 가운데 상자 모양이 아닌 것을 모두 찾아보세요.")
        self.play(FadeIn(objs), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        boxes = VGroup(SurroundingRectangle(objs[0], color=RED, buff=0.12), SurroundingRectangle(objs[2], color=RED, buff=0.12))
        a = M(f"{g('테니스공')}(공 모양)과 {g('풀')}(둥근기둥 모양)", 52).move_to([0, -2.1, 0])
        self.say(f"테니스공과 풀", "책과 지우개는 상자 모양이에요. 테니스공은 공 모양, 풀은 둥근기둥 모양이에요.")
        self.play(Create(boxes), FadeIn(a), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"평평한 부분도 있고 둥근 부분도 있어요.\n세우면 쌓이고 눕히면 굴러가요. 무슨 모양?", 54).move_to([0, 1.2, 0])
        self.say("무슨 모양일까요?", "하나 더 해 볼까요? 평평한 부분도 있고 둥근 부분도 있어요. 세우면 쌓이고 눕히면 굴러가요. 무슨 모양일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        sh = shape(1, 1.0).move_to([-2.2, -1.3, 0])
        a = M(f"{b('둥근기둥 모양')}", 64).move_to([1.6, -1.3, 0])
        self.say(f"{b('둥근기둥 모양')}", "둥근기둥 모양이에요. 위아래는 평평하고 옆은 둥글어요.")
        self.play(FadeIn(sh), FadeIn(a), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
