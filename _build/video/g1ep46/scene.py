"""「수학 원리 돋보기」 1학년 46화 — 수 배열표의 규칙 (1-2 5단원 규칙 찾기 5~6차시, 화 코드 1-2-5-c)

생활 속 수 배열(엘리베이터 버튼·사물함 번호) → 수 배열표에서 규칙(오른쪽 1씩, 아래 10씩, 오른쪽 아래 11씩)
→ 색칠한 수의 규칙(5씩 뛰어 세기: 일의 자리가 5와 0) → 나만의 수 규칙 만들기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, RoundedRectangle, Square, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW


def board(lo=1, hi=50, cell=0.56):
    cells = VGroup()
    for v in range(lo, hi + 1):
        r, c = divmod(v - lo, 10)
        sq = Square(cell, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([c * cell, -r * cell, 0])
        cells.add(VGroup(sq, T(str(v), int(cell * 44), INK).move_to(sq)))
    return cells


class G1Ep46(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 46
    EP_TITLE = "수 배열표의 규칙"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.life()
        self.table()
        self.colored()
        self.mine()
        self.practice()
        self.practice2()
        self.closing(f"수 배열표: 오른쪽 {b('1씩')} · 아래 {o('10씩')} · 오른쪽 아래 {g('11씩')}\n5씩 뛰어 세면 일의 자리가 5, 0, 5, 0 …",
                     next_preview="1학년 47화 · 받아올림 없는 두 자리 수 덧셈")
        self.wait(0.5)

    def life(self):
        self.section("생활 속 수 배열")
        lockers = VGroup()
        for v in range(1, 13):
            r = RoundedRectangle(width=1.0, height=1.0, corner_radius=0.08, fill_color="#DCE8F5", fill_opacity=1, stroke_color=INK, stroke_width=3)
            lockers.add(VGroup(r, T(str(v), 40, INK).move_to(r)))
        lockers.arrange_in_grid(rows=2, buff=0.08).move_to([0, 0.9, 0])
        self.say("사물함 번호", "교실 사물함 번호를 볼까요? 윗줄은 1부터 6까지, 아랫줄은 7부터 12까지 차례로 붙어 있어요.")
        self.play(FadeIn(lockers, lag_ratio=0.05), run_time=1.0)
        t = M(f"오른쪽으로 {b('1씩')}, 아래로 {o('6씩')} 커져요", 54).move_to([0, -1.2, 0])
        self.say("아래로는 6씩", "오른쪽으로 갈 때마다 1씩, 바로 아래 칸은 6씩 커져요. 한 줄에 6칸이라서 그래요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("수 배열표의 규칙")
        bd = board(1, 50, 0.56).move_to([-2.2, 0.4, 0])
        self.play(FadeIn(bd, lag_ratio=0.01), run_time=1.2)
        rowb = SurroundingRectangle(VGroup(*bd[10:20]), color=BLUE, buff=0.03)
        colb = SurroundingRectangle(VGroup(*[bd[k] for k in range(2, 50, 10)]), color=ORANGE, buff=0.03)
        diag = VGroup(*[bd[k][0].copy().set_fill(GREEN, opacity=0.45) for k in (0, 11, 22, 33, 44)])
        t1 = M(f"→ {b('1씩')}", 50).move_to([4.6, 1.6, 0])
        t2 = M(f"↓ {o('10씩')}", 50).move_to([4.6, 0.6, 0])
        t3 = M(f"↘ {g('11씩')}", 50).move_to([4.6, -0.4, 0])
        self.say("오른쪽 1씩, 아래 10씩", "오른쪽으로 1씩, 아래로 10씩 커져요.")
        self.play(Create(rowb), FadeIn(t1), run_time=0.5)
        self.play(Create(colb), FadeIn(t2), run_time=0.5)
        self.say("오른쪽 아래로 11씩", "오른쪽 아래로 비스듬히 가면 1, 12, 23, 34, 45. 11씩 커져요. 오른쪽으로 1, 아래로 10, 합해서 11이에요.")
        self.play(FadeIn(diag), FadeIn(t3), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def colored(self):
        self.section("색칠한 수의 규칙")
        bd = board(1, 50, 0.56).move_to([-2.2, 0.4, 0])
        self.play(FadeIn(bd), run_time=0.6)
        self.say("5씩 뛰어 세며 색칠해요", "5부터 5씩 뛰어 세며 색칠해 볼까요? 5, 10, 15, 20 …")
        self.play(*[bd[k - 1][0].animate.set_fill(YELLOW, opacity=0.8) for k in range(5, 51, 5)], run_time=1.0)
        t = M(f"색칠한 수는\n일의 자리가\n{o('5, 0, 5, 0')} …\n두 줄로 세로로\n놓여요", 46).move_to([4.4, 0.4, 0])
        self.say("일의 자리가 5와 0", "색칠한 수는 끝자리가 5, 0, 5, 0으로 되풀이되고, 배열표에서 두 줄로 세로로 나란히 놓여요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def mine(self):
        self.section("나만의 수 규칙")
        seq = VGroup(*[T(str(v), 80, BLUE) for v in (3, 6, 9, 12, 15)]).arrange(RIGHT, buff=0.7).move_to([0, 1.0, 0])
        self.say("3부터 3씩 커지게", "나만의 수 규칙을 만들어 볼까요? 3부터 3씩 커지게 수를 늘어놓아요. 3, 6, 9, 12, 15.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in seq], lag_ratio=0.25), run_time=1.4)
        t = M(f"친구에게: \"{b('3부터 3씩 커지는')} 규칙이야\"", 52).move_to([0, -0.8, 0])
        self.say("친구와 규칙을 말해요", "친구에게 3부터 3씩 커지는 규칙이라고 설명하고, 친구가 만든 규칙도 들어 봐요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"수 배열표에서 24의 바로 아래 칸, 바로 오른쪽 칸은?", 56).move_to([0, 1.0, 0])
        self.say("24의 아래 칸, 오른쪽 칸은?", "해 볼까요? 수 배열표에서 24의 바로 아래 칸과 바로 오른쪽 칸의 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"아래 칸 {o('34')} (10 큼) · 오른쪽 칸 {b('25')} (1 큼)", 58).move_to([0, -1.0, 0])
        self.say("34와 25", "아래 칸은 10 큰 34, 오른쪽 칸은 1 큰 25예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"2, 4, 6, 8, {o('□')}, {o('□')}", 96).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 2, 4, 6, 8, 네모, 네모. 규칙을 찾아 네모에 알맞은 수를 넣어 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"2씩 커져요 → {g('10')}, {g('12')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('10')}, {g('12')}", "2씩 커지는 규칙이에요. 8 다음은 10, 그다음은 12예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
