"""「수학 원리 돋보기」 2학년 23화 — 누가 나누어도 같은 기준 (2-1 5단원 분류하기 4~6차시, 화 코드 2-1-5-b)

'예쁜 것과 예쁘지 않은 것'은 사람마다 달라요 → 분명한 기준(색깔·바퀴 수)
→ 탈것을 바퀴 수로 분류하고 세기(표) → 분류하여 세면 좋은 점 → 책 정리하기 / 해 볼까요 2문제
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


class G2Ep23(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 23
    EP_TITLE = "누가 나누어도 같은 기준"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.vague()
        self.wheels()
        self.table()
        self.books()
        self.qa("해 볼까요?", "분명한 기준을 고르세요\n① 좋아하는 것과 싫어하는 것\n② 다리가 2개인 것과 4개인 것", "분명한 기준은?",
                "해 볼까요? 동물을 나누는 기준으로 알맞은 것은 무엇일까요? 1번 좋아하는 것과 싫어하는 것, 2번 다리가 2개인 것과 4개인 것.",
                f"{g('②')} 다리의 수", f"{g('②')}", "좋아하는지는 사람마다 다르지만, 다리의 수는 누가 세어도 같아요. 2번이 분명한 기준이에요.",
                qsize=50, qy=1.1, ay=-1.5)
        self.qa("해 볼까요? 2", "자전거 3대, 자동차 4대, 세발자전거 2대\n바퀴가 2개인 것은 몇 대일까요?", "바퀴가 2개인 것은?",
                "하나 더 해 볼까요? 자전거 3대, 자동차 4대, 세발자전거 2대가 있어요. 바퀴가 2개인 것은 몇 대일까요?",
                f"자전거 {g('3대')}", f"{g('3대')}", "바퀴가 2개인 것은 자전거예요. 세발자전거는 바퀴가 3개, 자동차는 4개예요. 그래서 3대예요.",
                qsize=50, last=True)
        self.closing(f"누가 나누어도 결과가 같은 {b('분명한 기준')}으로 분류해요\n분류하여 세면 {o('수를 한눈에')} 알 수 있어요",
                     next_preview="2학년 24화 · 묶어 세기와 뛰어 세기")
        self.wait(0.5)

    def vague(self):
        self.section("예쁜 것과 예쁘지 않은 것?")
        f1 = VGroup(*[Circle(radius=0.4, fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3) for c in (RED, YELLOW, PURPLE, BLUE)]).arrange(RIGHT, buff=0.5).move_to([0, 1.5, 0])
        self.add(f1)
        a = M(f"지우: 빨강·노랑이 예뻐요", 46).move_to([0, 0.5, 0])
        c = M(f"하준: 보라·파랑이 예뻐요", 46).move_to([0, -0.2, 0])
        self.say("예쁜 것?", "꽃을 예쁜 것과 예쁘지 않은 것으로 나누어 보았어요. 지우는 빨강과 노랑이, 하준이는 보라와 파랑이 예쁘대요.")
        self.play(FadeIn(a), FadeIn(c), run_time=0.7)
        t = M(f"사람마다 생각이 달라요 → {o('분명하지 않은 기준')}", 52).move_to([0, -1.3, 0])
        self.say("분명하지 않은 기준", "예쁜지 아닌지는 사람마다 생각이 달라서 결과가 달라져요. 이런 기준은 분명하지 않은 기준이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def wheels(self):
        self.section("분명한 기준: 바퀴의 수")
        def veh(n, col):
            body = RoundedRectangle(width=0.4 + 0.45 * n, height=0.5, corner_radius=0.15, fill_color=col, fill_opacity=0.9, stroke_color=INK, stroke_width=3)
            ws = VGroup(*[Circle(radius=0.16, fill_color=INK, fill_opacity=1, stroke_width=0) for _ in range(n)]).arrange(RIGHT, buff=0.22).next_to(body, DOWN, buff=-0.05)
            return VGroup(body, ws)
        vs = VGroup(veh(2, BLUE), veh(4, RED), veh(3, GREEN), veh(2, ORANGE), veh(4, PURPLE), veh(3, YELLOW), veh(4, BLUE), veh(2, RED))
        for v in vs:
            v.scale(0.75)
        vs.arrange(RIGHT, buff=0.3).move_to([0, 1.4, 0])
        self.say("탈것을 바퀴의 수로", "탈것을 바퀴의 수로 나누어 볼까요? 바퀴의 수는 누가 세어도 같아요.")
        self.play(FadeIn(vs, lag_ratio=0.1), run_time=1.0)
        g2 = VGroup(vs[0], vs[3], vs[7]); g3 = VGroup(vs[2], vs[5]); g4 = VGroup(vs[1], vs[4], vs[6])
        self.play(g2.animate.arrange(RIGHT, buff=0.15).move_to([-4.3, -0.2, 0]), g3.animate.arrange(RIGHT, buff=0.15).move_to([0, -0.2, 0]),
                  g4.animate.arrange(RIGHT, buff=0.15).move_to([4.3, -0.2, 0]), run_time=1.2)
        ls = VGroup(T("바퀴 2개", 40, INK).move_to([-4.3, -1.1, 0]), T("바퀴 3개", 40, INK).move_to([0, -1.1, 0]), T("바퀴 4개", 40, INK).move_to([4.3, -1.1, 0]))
        self.say("누가 나누어도 같아요", "바퀴가 2개, 3개, 4개인 것으로 나누었어요. 누가 나누어도 결과가 똑같아요. 이것이 분명한 기준이에요.")
        self.play(FadeIn(ls), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("분류하여 세기")
        heads = ["바퀴의 수", "2개", "3개", "4개"]
        vals = ["탈것의 수", "3", "2", "3"]
        cells = VGroup()
        for r, row in enumerate((heads, vals)):
            for c, v in enumerate(row):
                w = 2.6 if c == 0 else 1.6
                rect = Rectangle(width=w, height=0.9, fill_color=GREEN if r == 0 else "#FFFFFF", fill_opacity=0.25 if r == 0 else 1, stroke_color=INK, stroke_width=3)
                cells.add(VGroup(rect, T(v, 40, INK).move_to(rect)))
        top = VGroup(*cells[:4]).arrange(RIGHT, buff=0); bot = VGroup(*cells[4:]).arrange(RIGHT, buff=0)
        tb = VGroup(top, bot).arrange(DOWN, buff=0).move_to([0, 0.9, 0])
        self.say("표로 나타내요", "분류한 결과를 세어 표로 나타냈어요. 바퀴가 2개인 것 3대, 3개인 것 2대, 4개인 것 3대.")
        self.play(FadeIn(tb, lag_ratio=0.1), run_time=1.0)
        t = M(f"분류하여 세면 {b('어느 것이 많은지')} 한눈에 알 수 있어요", 48).move_to([0, -1.2, 0])
        self.say("좋은 점", "분류하여 세면 무엇이 몇 개인지, 어느 것이 많고 적은지 한눈에 알 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def books(self):
        self.section("학급 문고 정리하기")
        t1 = M("선생님의 고민: 학급 문고 책이 뒤섞여 찾기 어려워요", 46).move_to([0, 1.7, 0])
        cols = VGroup(
            VGroup(T("동화책", 40, BLUE), T("6권", 36, INK)).arrange(DOWN, buff=0.2),
            VGroup(T("과학책", 40, GREEN), T("4권", 36, INK)).arrange(DOWN, buff=0.2),
            VGroup(T("만화책", 40, ORANGE), T("5권", 36, INK)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=1.4).move_to([0, 0.3, 0])
        self.say("책의 종류로", "책을 종류에 따라 분류해 꽂으면 원하는 책을 쉽게 찾을 수 있어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(c) for c in cols], lag_ratio=0.3), run_time=1.0)
        t2 = M("기준을 정해 나누면 정리하고 찾기 쉬워요", 48).move_to([0, -1.3, 0])
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
