"""「수학 원리 돋보기」 1학년 7화 — 상자·둥근기둥·공 모양 (1-1 2단원 여러 가지 모양 2~4차시, 화 코드 1-1-2-a)

학교 물건에서 모양 찾기 → 같은 모양끼리 모으고 이름 짓기 → 상자 속 물건 만져 보기(평평한 부분·뾰족한 부분·둥근 부분)
→ 쌓아 보고 굴려 보기 → 놀이터 놀이 기구를 모양으로 만들기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rotate, RoundedRectangle,
                   SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, ball, box3d, cyl

NAMES = [("상자 모양", ORANGE), ("둥근기둥 모양", BLUE), ("공 모양", GREEN)]


def shape(kind, s=1.0):
    if kind == 0:
        return box3d(1.4 * s, 1.0 * s, 0.5 * s, ORANGE)
    if kind == 1:
        return cyl(0.95 * s, 1.35 * s, BLUE)
    return ball(0.6 * s, GREEN)


class G1Ep07(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 7
    EP_TITLE = "상자·둥근기둥·공 모양"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.find()
        self.touch()
        self.stack_roll()
        self.park()
        self.practice()
        self.practice2()
        self.closing(f"{o('상자 모양')}: 잘 쌓이고 · {b('둥근기둥 모양')}: 눕히면 굴러가고\n{g('공 모양')}: 어느 쪽으로나 잘 굴러가요",
                     next_preview="1학년 8화 · 같은 모양끼리 모아 보자")
        self.wait(0.5)

    def find(self):
        self.section("학교에서 찾은 물건")
        items = [("필통", 0), ("풀", 1), ("축구공", 2), ("휴지 상자", 0), ("음료 캔", 1), ("구슬", 2)]
        objs = VGroup()
        for k, (nm, kind) in enumerate(items):
            sh = shape(kind, 0.8)
            lab = T(nm, 38, INK).next_to(sh, DOWN, buff=0.25)
            objs.add(VGroup(sh, lab))
        objs.arrange(RIGHT, buff=0.55).move_to([0, 0.9, 0])
        self.say("교실과 학교에서 찾은 물건이에요", "교실과 학교에서 여러 가지 물건을 찾았어요. 필통, 풀, 축구공, 휴지 상자, 음료 캔, 구슬.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in objs], lag_ratio=0.15), run_time=1.6)
        self.wait(0.8)
        groups = VGroup()
        for kind in range(3):
            gr = VGroup(*[objs[k].copy() for k, (_, kk) in enumerate(items) if kk == kind]).arrange(RIGHT, buff=0.35)
            groups.add(gr)
        groups.arrange(RIGHT, buff=1.0).move_to([0, -1.2, 0]).scale(0.8)
        names = VGroup(*[T(NAMES[k][0], 40, NAMES[k][1]).next_to(groups[k], DOWN, buff=0.25) for k in range(3)])
        self.say("같은 모양끼리 모으고 이름을 지어요", "같은 모양끼리 모아 볼까요? 그리고 모양마다 이름을 지어 봐요. 상자 모양, 둥근기둥 모양, 공 모양.")
        self.play(objs.animate.set_opacity(0.25), FadeIn(groups, lag_ratio=0.2), run_time=1.2)
        self.play(FadeIn(names, lag_ratio=0.3), run_time=1.0)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def touch(self):
        self.section("상자 속 물건 만져 보기")
        box = RoundedRectangle(width=4.2, height=2.6, corner_radius=0.3, fill_color="#C9A46B", fill_opacity=1, stroke_color=INK, stroke_width=5).move_to([-4.6, 0.5, 0])
        hole = RoundedRectangle(width=1.6, height=0.6, corner_radius=0.3, fill_color=INK, fill_opacity=1, stroke_width=0).move_to(box.get_top() + DOWN * 0.6)
        self.say("눈을 감고 손으로 만져 봐요", "상자 속에 손을 넣어 물건을 만져 볼까요? 눈으로 보지 않고 손으로 느낀 것을 말해 봐요.")
        self.play(FadeIn(box), FadeIn(hole), run_time=0.6)
        rows = [(0, f"{o('평평한 부분')}과 {o('뾰족한 부분')}이 있어요"), (1, f"{b('평평한 부분')}과 {b('둥근 부분')}이 있어요"), (2, f"{g('모든 부분이 둥글어요')}")]
        shown = VGroup()
        for k, (kind, txt) in enumerate(rows):
            sh = shape(kind, 0.7).move_to([-1.9, 1.6 - k * 1.5, 0])
            t = M(txt, 38).next_to(sh, RIGHT, buff=0.4)
            shown.add(VGroup(sh, t))
            narr = ["상자 모양은 평평한 부분과 뾰족한 부분이 있어요.", "둥근기둥 모양은 위아래가 평평하고, 옆은 둥글어요.", "공 모양은 모든 부분이 둥글어요."][k]
            self.say(txt, narr)
            self.play(FadeIn(sh, shift=LEFT * 0.4), FadeIn(t), run_time=0.7)
            self.wait(0.6)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def stack_roll(self):
        self.section("쌓아 보고 굴려 보기")
        floor = Line([-6.6, -1.8, 0], [6.6, -1.8, 0], color=SOFT, stroke_width=5)
        b1 = shape(0, 0.8)
        b2 = shape(0, 0.8)
        stack = VGroup(b1, b2).arrange(UP, buff=0).move_to([-4.6, -1.8, 0], aligned_edge=DOWN)
        c1 = shape(1, 0.8).move_to([-0.6, -1.8, 0], aligned_edge=DOWN)
        bl = shape(2, 0.8).move_to([3.6, -1.8, 0], aligned_edge=DOWN)
        self.play(Create(floor), FadeIn(stack), FadeIn(c1), FadeIn(bl), run_time=0.8)
        t1 = T("잘 쌓여요", 36, ORANGE).move_to([-4.6, 0.6, 0])
        self.say(f"{o('상자 모양')}은 잘 쌓여요", "상자 모양은 평평한 부분이 있어서 잘 쌓여요. 하지만 굴러가지는 않아요.")
        self.play(FadeIn(t1), Indicate(stack, color=ORANGE), run_time=0.8)
        t2 = T("눕히면 굴러가요", 36, BLUE).move_to([-0.2, 0.6, 0])
        self.say(f"{b('둥근기둥 모양')}은 세우면 쌓이고, 눕히면 굴러가요", "둥근기둥 모양은 세우면 쌓을 수 있고, 눕히면 한쪽으로 굴러가요.")
        self.play(FadeIn(t2), Rotate(c1, PI / 2), run_time=0.8)
        self.play(c1.animate.shift(RIGHT * 1.4), run_time=0.8)
        t3 = T("어디로나 굴러가요", 36, GREEN).move_to([4.2, 0.6, 0])
        self.say(f"{g('공 모양')}은 어느 쪽으로나 굴러가요", "공 모양은 둥글어서 어느 쪽으로나 잘 굴러가요. 그래서 쌓기는 어려워요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.play(bl.animate.shift(RIGHT * 2.0), run_time=0.8)
        self.play(bl.animate.shift(LEFT * 1.6), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def park(self):
        self.section("모양으로 놀이터 만들기")
        floor = Line([-6.6, -1.9, 0], [6.6, -1.9, 0], color=SOFT, stroke_width=5)
        # 미끄럼틀 탑: 상자 3개 쌓기, 터널: 둥근기둥 눕히기, 공: 공 모양
        tower = VGroup(*[shape(0, 0.8) for _ in range(3)]).arrange(UP, buff=0).move_to([-4.2, -1.9, 0], aligned_edge=DOWN)
        slide = Line(tower.get_corner(UP + RIGHT) + LEFT * 0.2, [-1.6, -1.9, 0], color=RED, stroke_width=14)
        tunnel = shape(1, 1.1).rotate(PI / 2).move_to([1.4, -1.9, 0], aligned_edge=DOWN)
        balls = VGroup(*[shape(2, 0.55) for _ in range(3)]).arrange(RIGHT, buff=0.15).move_to([4.6, -1.9, 0], aligned_edge=DOWN)
        self.say("모양으로 놀이 기구를 만들어요", "세 가지 모양으로 놀이터를 만들어 볼까요?")
        self.play(Create(floor), run_time=0.4)
        self.say(f"{o('상자')}로 미끄럼틀 탑", "상자 모양을 쌓아 미끄럼틀 탑을 만들고,")
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.3) for x in tower], lag_ratio=0.3), Create(slide), run_time=1.2)
        self.say(f"{b('둥근기둥')}을 눕혀 터널", "둥근기둥 모양을 눕혀 터널을 만들고,")
        self.play(FadeIn(tunnel, shift=DOWN * 0.3), run_time=0.7)
        self.say(f"{g('공')}으로 공놀이", "공 모양으로는 공놀이를 해요. 모양의 특징을 알면 알맞은 곳에 쓸 수 있어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.3) for x in balls], lag_ratio=0.2), run_time=0.9)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"높이 쌓으려면 어떤 모양이 가장 좋을까요?", 58).move_to([0, 1.8, 0])
        opts = VGroup(*[VGroup(shape(k, 0.8), T(NAMES[k][0], 36, NAMES[k][1])).arrange(DOWN, buff=0.3) for k in range(3)]).arrange(RIGHT, buff=1.4).move_to([0, -0.2, 0])
        self.say("높이 쌓으려면?", "해 볼까요? 탑을 높이 쌓으려면 어떤 모양이 가장 좋을까요?")
        self.play(FadeIn(q), FadeIn(opts), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(opts[0], color=GREEN, buff=0.15)
        a = M(f"평평한 부분이 많은 {o('상자 모양')}", 56).move_to([0, -2.2, 0])
        self.say(f"{o('상자 모양')}", "상자 모양이에요. 평평한 부분이 많아서 위에 올려도 잘 쌓여요.")
        self.play(Create(box), FadeIn(a), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"어느 쪽으로나 잘 굴러가는 모양은?", 58).move_to([0, 1.8, 0])
        opts = VGroup(*[VGroup(shape(k, 0.8), T(NAMES[k][0], 36, NAMES[k][1])).arrange(DOWN, buff=0.3) for k in range(3)]).arrange(RIGHT, buff=1.4).move_to([0, -0.2, 0])
        self.say("어느 쪽으로나 굴러가는 모양은?", "하나 더 해 볼까요? 어느 쪽으로 밀어도 잘 굴러가는 모양은 무엇일까요?")
        self.play(FadeIn(q), FadeIn(opts), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(opts[2], color=GREEN, buff=0.15)
        a = M(f"모든 부분이 둥근 {g('공 모양')}", 56).move_to([0, -2.2, 0])
        self.say(f"{g('공 모양')}", "공 모양이에요. 모든 부분이 둥글어서 어느 쪽으로나 굴러가요. 둥근기둥 모양은 눕혔을 때 한쪽으로만 굴러가요.")
        self.play(Create(box), FadeIn(a), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
