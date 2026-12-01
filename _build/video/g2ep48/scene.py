"""「수학 원리 돋보기」 2학년 48화 — 걸린 시간 (2-2 4단원 시각과 시간 6차시, 화 코드 2-2-4-e)

체험 학습 일정 → 9시 30분부터 11시 10분까지 시간 띠로 → 1시간 40분 = 100분
→ 1시간씩, 10분씩 나누어 세기 → 영화가 몇 시에 끝날까? / 해 볼까요 2문제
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


def band(start_h, start_m, end_h, end_m, x0=-5.6, x1=5.6, y=0.0, h0=None, h1=None):
    """시간 띠: h0시 ~ h1시를 10분 칸으로, start~end 색칠"""
    h0 = start_h if h0 is None else h0
    h1 = (end_h + (1 if end_m else 0)) if h1 is None else h1
    n = (h1 - h0) * 6
    w = (x1 - x0) / n
    cells = VGroup()
    s = (start_h - h0) * 6 + start_m // 10
    e = (end_h - h0) * 6 + end_m // 10
    for k in range(n):
        cells.add(Rectangle(width=w, height=0.6, fill_color=GREEN if s <= k < e else "#FFFFFF", fill_opacity=0.6 if s <= k < e else 1, stroke_color=INK, stroke_width=2).move_to([x0 + w * (k + 0.5), y, 0]))
    labs = VGroup(*[T(f"{h0 + j}시", 28, INK).move_to([x0 + w * 6 * j, y + 0.55, 0]) for j in range(h1 - h0 + 1)])
    return VGroup(cells, labs)


import math
import numpy as np


def clk(h, m, r=1.6, center=(0, 0, 0)):
    """눈금 시계: VGroup(판, 눈금, 숫자, 짧은바늘, 긴바늘, 점)"""
    from manim import Dot
    c = np.array(center, dtype=float)
    face = Circle(radius=r, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=6).move_to(c)
    tk = VGroup()
    for k in range(60):
        a = math.radians(6 * k)
        d = np.array([math.sin(a), math.cos(a), 0])
        tk.add(Line(c + d * r * (0.86 if k % 5 == 0 else 0.92), c + d * r * 0.98, color=INK, stroke_width=4 if k % 5 == 0 else 2))
    nums = VGroup(*[T(str(k), int(r * 20), INK).move_to(c + 0.70 * r * np.array([math.sin(math.radians(30 * k)), math.cos(math.radians(30 * k)), 0])) for k in range(1, 13)])
    am = math.radians(6 * m)
    ah = math.radians(30 * (h % 12) + 0.5 * m)
    mh = Line(c, c + 0.84 * r * np.array([math.sin(am), math.cos(am), 0]), color=BLUE, stroke_width=7)
    hh = Line(c, c + 0.5 * r * np.array([math.sin(ah), math.cos(ah), 0]), color=ORANGE, stroke_width=11)
    return VGroup(face, tk, nums, hh, mh, Dot(c, radius=0.08, color=INK))


def R(mob, y, x0=-2.0, wmax=7.6):
    """오른쪽 글: 왼쪽 끝을 x0에 맞추고 너무 길면 줄임"""
    if mob.width > wmax:
        mob.scale(wmax / mob.width)
    return mob.move_to([0, y, 0]).align_to([x0, 0, 0], LEFT)


def set_time(S, ck, h, m, run_time=1.0):
    """시계 바늘을 h시 m분으로 옮김(Transform)"""
    from manim import Transform
    new = clk(h, m, ck[0].width / 2, ck[0].get_center())
    S.play(Transform(ck[3], new[3]), Transform(ck[4], new[4]), run_time=run_time)


class G2Ep48(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 48
    EP_TITLE = "걸린 시간"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.trip()
        self.split()
        self.end_time()
        self.qa("해 볼까요?", "2시 20분에 출발해서 3시 50분에 도착했어요.\n걸린 시간은 몇 시간 몇 분일까요?", "걸린 시간은?",
                "해 볼까요? 2시 20분에 출발해서 3시 50분에 도착했어요. 걸린 시간은 몇 시간 몇 분일까요?",
                f"2시 20분 → 3시 20분(1시간) → 3시 50분(30분) → {g('1시간 30분')}", f"{g('1시간 30분')}", "2시 20분에서 1시간 뒤가 3시 20분, 거기서 30분 더 가면 3시 50분. 1시간 30분 걸렸어요.", qsize=50, asize=46)
        self.qa("해 볼까요? 2", "40분 동안 책을 읽었어요. 4시 30분에 시작했다면\n몇 시 몇 분에 끝났을까요?", "끝난 시각은?",
                "하나 더 해 볼까요? 4시 30분에 책 읽기를 시작해서 40분 동안 읽었어요. 몇 시 몇 분에 끝났을까요?",
                f"30분 + 40분 = 70분 → {g('5시 10분')}", f"{g('5시 10분')}", "4시 30분에서 30분이 지나면 5시, 10분이 더 지나면 5시 10분이에요.", qsize=48, last=True)
        self.closing(f"걸린 시간은 시간 띠에서 {b('1시간씩')}, {o('10분씩')} 세어 구해요\n9시 30분 → 11시 10분: 1시간 40분",
                     next_preview="2학년 49화 · 하루는 24시간, 오전과 오후")
        self.wait(0.5)

    def trip(self):
        self.section("체험 학습")
        a = clk(9, 30, 1.2, (-4.4, 1.0, 0))
        c = clk(11, 10, 1.2, (-1.4, 1.0, 0))
        la = T("출발 9시 30분", 30, INK).next_to(a, DOWN, buff=0.15)
        lc = T("도착 11시 10분", 30, INK).next_to(c, DOWN, buff=0.15)
        self.say("얼마나 걸렸을까요?", "체험 학습을 가는 버스가 9시 30분에 출발해서 11시 10분에 도착했어요. 걸린 시간은 얼마일까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.7)
        t = M("시간 띠에\n나타내 볼까요?", 50).move_to([3.8, 1.0, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def split(self):
        self.section("시간 띠로 세기")
        bd = band(9, 30, 11, 10, y=1.0, h0=9, h1=12)
        self.play(FadeIn(bd), run_time=0.8)
        self.say("1시간과 40분", "9시 30분에서 10시 30분까지 6칸이 1시간, 10시 30분에서 11시 10분까지 4칸이 40분이에요.")
        t1 = M(f"9시 30분 → 10시 30분: {b('1시간')}", 50).move_to([0, -0.1, 0])
        t2 = M(f"10시 30분 → 11시 10분: {o('40분')}", 50).move_to([0, -0.9, 0])
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M(f"{g('1시간 40분')} = 100분", 60).move_to([0, -1.8, 0])
        self.say("1시간 40분", "모두 1시간 40분, 분으로 바꾸면 100분 걸렸어요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def end_time(self):
        self.section("몇 시에 끝날까요?")
        t1 = M("영화가 1시 40분에 시작해서 1시간 30분 동안 해요", 50).move_to([0, 1.4, 0])
        self.say("끝나는 시각", "영화가 1시 40분에 시작해서 1시간 30분 동안 해요. 몇 시 몇 분에 끝날까요?")
        self.play(FadeIn(t1), run_time=0.5)
        t2 = M(f"1시간 뒤: 2시 40분 → 30분 뒤: {g('3시 10분')}", 56).move_to([0, 0.1, 0])
        self.say("3시 10분", "1시간 뒤는 2시 40분, 거기서 30분 뒤는 3시 10분이에요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
