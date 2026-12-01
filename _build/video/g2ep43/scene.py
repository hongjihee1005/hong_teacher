"""「수학 원리 돋보기」 2학년 43화 — 길이 어림하기 (2-2 3단원 길이 재기 6~7차시, 화 코드 2-2-3-e)

내 몸의 길이 알기(한 뼘 약 15 cm, 한 걸음 약 50 cm, 양팔 약 1 m 20 cm) → 몸으로 어림하기
→ 1 m를 기준으로 긴 길이 어림(칠판 약 4 m) → 어림하고 줄자로 확인 / 해 볼까요 2문제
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
                    tens_ones, unit1, cube1000, place_table, vcalc, clock, ten_frame)




class G2Ep43(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 43
    EP_TITLE = "길이 어림하기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.body()
        self.estimate()
        self.meter_ref()
        self.check()
        self.qa("해 볼까요?", "한 걸음이 약 50 cm인 친구가\n복도를 6걸음 걸었어요. 복도의 길이는 약 몇 m?", "약 몇 m?",
                "해 볼까요? 한 걸음이 약 50 센티미터인 친구가 6걸음 걸었어요. 걸은 길이는 약 몇 미터일까요?",
                f"50 cm씩 6번 = 300 cm → 약 {g('3 m')}", f"약 {g('3 m')}", "50, 100, 150, 200, 250, 300. 300 센티미터는 3 미터예요. 약 3 미터예요.", qsize=50)
        self.qa("해 볼까요? 2", "알맞은 단위를 고르세요\n교실 문의 높이 약 2 (cm, m) · 연필 약 15 (cm, m)", "알맞은 단위는?",
                "하나 더 해 볼까요? 교실 문의 높이는 약 2, 연필의 길이는 약 15예요. 각각 센티미터와 미터 중 알맞은 단위는 무엇일까요?",
                f"문 약 2 {g('m')} · 연필 약 15 {g('cm')}", "m, cm", "문의 높이는 약 2 미터, 연필은 약 15 센티미터예요. 2 센티미터인 문이나 15 미터인 연필은 없지요.", qsize=48, last=True)
        self.closing(f"몸의 길이나 {b('1 m')}를 기준으로 길이를 어림해요\n어림한 뒤 자나 줄자로 재어 확인해요",
                     next_preview="2학년 44화 · 몇 시 몇 분(5분 단위)")
        self.wait(0.5)

    def body(self):
        self.section("내 몸의 길이")
        rows = VGroup(M(f"한 뼘 → 약 {o('15 cm')}", 56), M(f"한 걸음 → 약 {o('50 cm')}", 56), M(f"양팔을 벌린 길이 → 약 {o('1 m 20 cm')}", 56)).arrange(DOWN, buff=0.4, aligned_edge=LEFT).move_to([0, 0.6, 0])
        self.say("몸의 길이를 재어 두어요", "내 몸의 길이를 미리 재어 두면 자가 없어도 길이를 어림할 수 있어요. 예를 들어 한 뼘은 약 15 센티미터, 한 걸음은 약 50 센티미터, 양팔을 벌린 길이는 약 1 미터 20 센티미터예요.")
        for r in rows:
            self.play(FadeIn(r), run_time=0.5)
        t = M("(사람마다 달라요 · 내 몸으로 직접 재어 보세요)", 40).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.4)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def estimate(self):
        self.section("몸으로 어림하기")
        desk = Rectangle(width=8.0, height=0.5, fill_color="#C9965F", fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([0, 1.0, 0])
        from manim import ArcBetweenPoints
        self.say("책상을 뼘으로", "책상의 긴 쪽을 뼘으로 재었더니 4뼘이었어요. 한 뼘이 약 15 센티미터라면 책상은 약 몇 센티미터일까요?")
        self.play(FadeIn(desk), run_time=0.4)
        for k in range(4):
            self.play(Create(ArcBetweenPoints([-4 + 2 * k, 1.35, 0], [-2 + 2 * k, 1.35, 0], angle=-1.2, color=ORANGE, stroke_width=6)), run_time=0.3)
        t = M(f"15 + 15 + 15 + 15 = 60 → 약 {g('60 cm')}", 56).move_to([0, -0.6, 0])
        self.say("약 60 cm", "15 센티미터씩 4번이면 60 센티미터. 책상은 약 60 센티미터예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def meter_ref(self):
        self.section("1 m로 긴 길이 어림하기")
        board = Rectangle(width=10.0, height=1.4, fill_color="#2F5D50", fill_opacity=1, stroke_color="#8B5A2B", stroke_width=8).move_to([0, 1.1, 0])
        self.say("칠판의 길이", "칠판처럼 긴 길이는 1 미터가 몇 번쯤 들어갈지 생각해 어림해요.")
        self.play(FadeIn(board), run_time=0.4)
        for k in range(4):
            seg = Line([-5 + 2.5 * k, 0.2, 0], [-2.5 + 2.5 * k, 0.2, 0], color=YELLOW if k % 2 == 0 else ORANGE, stroke_width=12)
            self.play(Create(seg), FadeIn(T("1 m", 30, INK).next_to(seg, DOWN, buff=0.1)), run_time=0.35)
        t = M(f"1 m가 4번쯤 → 약 {g('4 m')}", 58).move_to([0, -1.2, 0])
        self.say("약 4 m", "1 미터가 4번쯤 들어가니 칠판은 약 4 미터예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def check(self):
        self.section("어림하고 재어 확인하기")
        hdr = VGroup(T("물건", 40, INK), T("어림한 길이", 40, INK), T("잰 길이", 40, INK)).arrange(RIGHT, buff=1.2)
        r1 = VGroup(T("책상", 40, INK), T("약 60 cm", 40, BLUE), T("64 cm", 40, GREEN))
        r2 = VGroup(T("칠판", 40, INK), T("약 4 m", 40, BLUE), T("3 m 90 cm", 40, GREEN))
        for r in (r1, r2):
            for k in range(3):
                r[k].move_to([hdr[k].get_x(), 0, 0])
        tb = VGroup(hdr, r1, r2)
        hdr.move_to([0, 1.5, 0]); r1.set_y(0.6); r2.set_y(-0.3)
        for r in (r1, r2):
            for k in range(3):
                r[k].set_x(hdr[k].get_x())
        self.say("가까울수록 잘 어림했어요", "어림한 길이를 자나 줄자로 재어 확인해요. 어림한 길이와 잰 길이가 가까울수록 어림을 잘한 거예요.")
        self.play(FadeIn(hdr), run_time=0.4)
        self.play(FadeIn(r1), run_time=0.5)
        self.play(FadeIn(r2), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
