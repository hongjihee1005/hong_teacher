"""「수학 원리 돋보기」 2학년 52화 — ○로 그래프 그리기 (2-2 5단원 표와 그래프 4차시, 화 코드 2-2-5-b)

좋아하는 동물 표 → 그래프 그리는 순서(가로·세로 정하기 → 칸 수 정하기 → 아래에서부터 ○ 하나씩 → 제목)
→ ○ 대신 ×, /로 → 가로로 그린 그래프 / 해 볼까요 2문제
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


def table(heads, vals, w=1.6, w0=2.6, size=38, col=GREEN):
    top, bot = VGroup(), VGroup()
    for k, (hv, vv) in enumerate(zip(heads, vals)):
        ww = w0 if k == 0 else w
        r1 = Rectangle(width=ww, height=0.85, fill_color=col, fill_opacity=0.25, stroke_color=INK, stroke_width=3)
        r2 = Rectangle(width=ww, height=0.85, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
        top.add(VGroup(r1, T(hv, size, INK).move_to(r1)))
        bot.add(VGroup(r2, T(vv, size, INK).move_to(r2)))
    top.arrange(RIGHT, buff=0); bot.arrange(RIGHT, buff=0)
    return VGroup(top, bot).arrange(DOWN, buff=0)


def ograph(names, counts, mark="○", cell=0.62, maxn=6, col=BLUE):
    """○ 그래프: 가로 이름, 세로 칸(아래에서부터)"""
    g_ = VGroup()
    cols = VGroup()
    for k, (nm, c) in enumerate(zip(names, counts)):
        x = k * max(cell * 2.0, 1.25)
        cells = VGroup(*[Square(cell, stroke_color=INK, stroke_width=2).move_to([x, (j + 0.5) * cell, 0]) for j in range(maxn)])
        ms = VGroup(*[T(mark, int(cell * 60), col).move_to([x, (j + 0.5) * cell, 0]) for j in range(c)])
        lab = T(nm, 28, INK).move_to([x, -0.35, 0])
        cols.add(VGroup(cells, ms, lab))
    ylab = VGroup(*[T(str(j + 1), 26, SOFT).move_to([-cell * 1.1, (j + 0.5) * cell, 0]) for j in range(maxn)])
    g_.add(cols, ylab)
    return g_


class G2Ep52(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 52
    EP_TITLE = "○로 그래프 그리기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.from_table()
        self.steps()
        self.draw()
        self.other()
        self.qa("해 볼까요?", "그래프에서 ○가 가장 적은 동물은?", "가장 적은 동물은?",
                "해 볼까요? 그래프에서 좋아하는 학생이 가장 적은 동물은 무엇일까요?",
                f"○ 2개인 {g('토끼')}", f"{g('토끼')}", "○가 가장 낮게 쌓인 동물을 찾으면 돼요. 토끼가 2명으로 가장 적어요.",
                qsize=52, qy=-0.75, ay=-1.6, pic=ograph(["강아지", "고양이", "토끼", "햄스터"], [5, 4, 2, 3], maxn=5, cell=0.42).move_to([0, 1.25, 0]))
        self.qa("해 볼까요? 2", "그래프에서 ○를 위에서부터 그리면 안 되는 까닭은?", "왜 아래에서부터?",
                "하나 더 해 볼까요? 그래프의 ○는 왜 아래에서부터 빈칸 없이 채워 그려야 할까요?",
                f"높이로 {g('많고 적음')}을 바로 비교하려고", "많고 적음을 비교하려고", "아래에서부터 빈칸 없이 그려야 ○의 높이가 수를 정확히 보여 줘서, 많고 적음을 한눈에 비교할 수 있어요.",
                qsize=50, asize=52, last=True)
        self.closing(f"그래프는 {b('아래에서부터')} 빈칸 없이 ○를 하나씩 그려요\n○ 대신 ×, /를 써도 돼요",
                     next_preview="2학년 53화 · 표와 그래프는 무엇이 좋을까?")
        self.wait(0.5)

    def from_table(self):
        self.section("좋아하는 동물")
        tb = table(["동물", "강아지", "고양이", "토끼", "햄스터", "합계"], ["학생 수(명)", "5", "4", "2", "3", "14"], 1.4, 2.6, 34).move_to([0, 1.0, 0])
        self.say("표", "우리 반 친구들이 좋아하는 동물을 조사해 표로 나타냈어요. 이것을 그래프로 나타내 볼까요?")
        self.play(FadeIn(tb), run_time=0.7)
        t = M("어느 동물이 가장 많을까요? 한눈에 보이게 하려면?", 48).move_to([0, -0.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def steps(self):
        self.section("그래프 그리는 순서")
        rows = VGroup(M(f"① 가로에 {b('동물')}, 세로에 {o('학생 수')}를 정해요", 46), M("② 가장 많은 수(5명)까지 칸을 정해요", 46),
                      M(f"③ {g('아래에서부터')} ○를 한 칸에 하나씩 그려요", 46), M("④ 그래프의 제목을 붙여요", 46)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([0, 0.5, 0])
        self.say("네 단계", "그래프는 이 차례로 그려요. 가로와 세로에 무엇을 쓸지 정하고, 칸 수를 정한 다음, 아래에서부터 ○를 그리고, 제목을 붙여요.")
        for r in rows:
            self.play(FadeIn(r), run_time=0.45)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def draw(self):
        self.section("○로 그리기")
        gr = ograph(["강아지", "고양이", "토끼", "햄스터"], [5, 4, 2, 3], maxn=5, cell=0.6).move_to([-1.5, 0.5, 0])
        cols = gr[0]
        self.add(gr[1])
        for c in cols:
            self.add(c[0], c[2])
        title = T("좋아하는 동물별 학생 수", 36, INK).next_to(gr, UP, buff=0.2)
        self.say("아래에서부터 하나씩", "강아지는 5명이니까 아래에서부터 ○를 5개 그려요. 고양이는 4개, 토끼는 2개, 햄스터는 3개.")
        for c in cols:
            self.play(LaggedStart(*[FadeIn(m, shift=DOWN * 0.1) for m in c[1]], lag_ratio=0.2), run_time=0.6)
        self.play(FadeIn(title), run_time=0.4)
        t = M(f"○가 가장 높은\n{g('강아지')}가\n가장 많아요", 50).move_to([4.4, 0.6, 0])
        self.say("가장 많은 동물", "○가 가장 높이 쌓인 강아지를 좋아하는 친구가 가장 많아요. 한눈에 보이지요?")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def other(self):
        self.section("×, /로, 가로로")
        g1 = ograph(["봄", "여름", "가을"], [3, 4, 2], mark="×", maxn=4, cell=0.5, col=ORANGE).move_to([-3.4, 0.6, 0])
        g2 = VGroup()
        names, cnt = ["봄", "여름", "가을"], [3, 4, 2]
        for k, (nm, c) in enumerate(zip(names, cnt)):
            y = -k * 0.6
            cells = VGroup(*[Square(0.5, stroke_color=INK, stroke_width=2).move_to([0.5 * (j + 0.5), y, 0]) for j in range(4)])
            ms = VGroup(*[T("/", 34, GREEN).move_to([0.5 * (j + 0.5), y, 0]) for j in range(c)])
            g2.add(VGroup(T(nm, 30, INK).move_to([-0.5, y, 0]), cells, ms))
        g2.move_to([3.0, 0.6, 0])
        self.say("여러 가지 그래프", "○ 대신 ×나 /를 써도 돼요. 세로 대신 가로로 그릴 수도 있어요. 가로로 그릴 때는 왼쪽에서부터 차례로 그려요.")
        self.play(FadeIn(g1), run_time=0.7)
        self.play(FadeIn(g2), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
