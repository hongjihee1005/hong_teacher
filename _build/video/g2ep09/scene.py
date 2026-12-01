"""「수학 원리 돋보기」 2학년 9화 — (두 자리 수) + (한 자리 수), 받아올림 (2-1 3단원 덧셈과 뺄셈 2차시, 화 코드 2-1-3-a)

27 + 5: 수 모형으로(낱개 10개 → 십 모형 1개) → 10을 만들어 더하기(5를 3과 2로 가르기)
→ 이어 세기·수직선 → 세로셈과 받아올림 1 / 해 볼까요 2문제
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


def vert(a, c, res=None, op="+", carry=None, size=90):
    def row(v, sign=""):
        s = f"{v:>2}"
        sg = T(sign or "+", size, INK)
        if not sign:
            sg.set_opacity(0)
        d0 = T(s[0], size, BLUE)
        if s[0] == " ":
            d0.set_opacity(0)
        return VGroup(sg, d0, T(s[1], size, ORANGE)).arrange(RIGHT, buff=0.25)
    r1, r2 = row(a), row(c, op)
    for r in (r1, r2):
        if f"{a:>2}"[0] == " ":
            pass
    g_ = VGroup(r1, r2).arrange(DOWN, buff=0.15, aligned_edge=RIGHT)
    ln = Line(g_.get_corner(DOWN + LEFT) + DOWN * 0.15, g_.get_corner(DOWN + RIGHT) + DOWN * 0.15, color=INK, stroke_width=5)
    out = VGroup(g_, ln)
    if res is not None:
        r3 = row(res)
        for k in (1, 2):
            r3[k].set_color(GREEN)
        r3.next_to(ln, DOWN, buff=0.2).align_to(g_, RIGHT)
        out.add(r3)
    if carry is not None:
        cy = T(str(carry), int(size * 0.5), RED).next_to(r1[1], UP, buff=0.1)
        out.add(cy)
    return out


class G2Ep09(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 9
    EP_TITLE = "(두 자리 수) + (한 자리 수), 받아올림"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.make10()
        self.count_on()
        self.column()
        self.qa("해 볼까요?", "38 + 6 = ?", "38 + 6은?", "해 볼까요? 38 더하기 6은 얼마일까요?",
                f"8 + 6 = 14 → 30 + 14 = {g('44')}", f"{g('44')}", "낱개끼리 8 더하기 6은 14, 10을 받아올려서 30과 14를 더하면 44예요.", qsize=110)
        self.qa("해 볼까요? 2", "구슬 45개가 있었는데 7개를 더 샀어요.\n구슬은 모두 몇 개일까요?", "모두 몇 개?",
                "하나 더 해 볼까요? 구슬 45개가 있었는데 7개를 더 샀어요. 구슬은 모두 몇 개일까요?",
                f"45 + 7 = {g('52')}", f"{g('52')}개", "45 더하기 7. 낱개끼리 5 더하기 7은 12, 10을 받아올리면 52예요. 구슬은 52개예요.",
                qsize=56, asize=80, last=True)
        self.closing(f"낱개끼리 더해 {o('10이 넘으면')} 10을 {b('십의 자리로 받아올려요')}\n27 + 5 = 32",
                     next_preview="2학년 10화 · (두 자리 수) + (두 자리 수)")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        a = tens_ones(2, 7, h=1.8).move_to([-2.4, 1.0, 0])
        c = tens_ones(0, 5, h=1.8).move_to([2.6, 1.0, 0])
        la = T("27", 60, INK).next_to(a, DOWN, buff=0.25)
        lc = T("5", 60, INK).next_to(c, DOWN, buff=0.25)
        self.say("27 + 5", "빈 병 27개를 모았는데 5개를 더 모았어요. 모두 몇 개일까요? 27 더하기 5를 수 모형으로 알아봐요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        self.play(FadeOut(lc), FadeOut(la), c[1].animate.next_to(a[1], RIGHT, buff=0.15), run_time=0.8)
        ones = VGroup(*a[1], *c[1])
        box = SurroundingRectangle(VGroup(*ones[:10]), color=GREEN, buff=0.08)
        self.say("낱개가 12개", "낱개를 모으면 7 더하기 5는 12개. 낱개 10개를 십 모형 1개로 바꿀 수 있어요.")
        self.play(Create(box), run_time=0.5)
        new = stick10(BLUE, 0.3, 1.8).next_to(a[0], RIGHT, buff=0.18)
        self.play(FadeOut(VGroup(*ones[:10]), box), FadeIn(new), VGroup(*ones[10:]).animate.next_to(new, RIGHT, buff=0.5), run_time=1.0)
        t = M(f"십 모형 {b('3')}개, 낱개 {o('2')}개 → {g('32')}", 58).move_to([0, -1.4, 0])
        self.say(f"{g('32')}", "십 모형 3개와 낱개 2개, 32예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def make10(self):
        self.section("10을 만들어 더하기")
        t1 = M("27 + 5", 90).move_to([0, 1.6, 0])
        self.say("5를 3과 2로", "다른 방법도 있어요. 27이 30이 되려면 3이 더 필요해요. 그래서 5를 3과 2로 갈라요.")
        self.play(FadeIn(t1), run_time=0.5)
        l1 = Line([1.2, 1.15, 0], [0.6, 0.45, 0], color=INK, stroke_width=3)
        l2 = Line([1.2, 1.15, 0], [1.8, 0.45, 0], color=INK, stroke_width=3)
        n3 = T("3", 60, ORANGE).move_to([0.5, 0.1, 0])
        n2 = T("2", 60, ORANGE).move_to([1.9, 0.1, 0])
        self.play(Create(l1), Create(l2), FadeIn(n3), FadeIn(n2), run_time=0.7)
        t2 = M(f"27 + 3 = {b('30')},  30 + 2 = {g('32')}", 64).move_to([0, -1.2, 0])
        self.say("30을 만들고 2를 더해요", "27에 3을 더하면 30, 30에 남은 2를 더하면 32예요. 10을 만들면 계산이 쉬워져요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def count_on(self):
        self.section("수직선에서 이어 세기")
        nl = number_line(10, -5.0, 5.0, 0.6, 1, 30)
        for k, lab in enumerate(nl[2]):
            lab.become(T(str(25 + k), 32, SOFT).move_to(lab))
        self.say("27에서 5칸", "수직선에서 27부터 5칸 뛰어 볼까요? 28, 29, 30, 31, 32.")
        self.play(Create(nl[0]), FadeIn(nl[1]), FadeIn(nl[2]), run_time=0.7)
        from manim import ArcBetweenPoints
        for k in range(5):
            x0, x1 = nl.x(2 + k), nl.x(3 + k)
            self.play(Create(ArcBetweenPoints([x0, 0.7, 0], [x1, 0.7, 0], angle=-1.5, color=ORANGE, stroke_width=5)), run_time=0.3)
        self.play(nl[2][7].animate.set_color(GREEN).scale(1.6), run_time=0.5)
        t = M(f"30을 지나면 십의 자리가 {b('2')}에서 {b('3')}으로", 52).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 계산하기")
        v = vert(27, 5, 32, carry=1).move_to([-2.6, 0.4, 0])
        self.say("일의 자리부터", "세로로 계산할 때는 일의 자리부터 더해요. 7 더하기 5는 12. 2는 일의 자리에 쓰고, 10은 십의 자리로 받아올려 작게 1이라고 써요.")
        self.play(FadeIn(v[0]), Create(v[1]), run_time=0.7)
        self.play(FadeIn(v[2][2]), FadeIn(v[3]), run_time=0.7)
        note = M(f"받아올린 <span foreground=\'#E2574C\'>1</span>과 2를 더해\n십의 자리 {g('3')}", 50).move_to([3.0, 0.5, 0])
        self.say("받아올린 1을 더해요", "십의 자리는 받아올린 1과 2를 더해서 3. 답은 32예요.")
        self.play(FadeIn(v[2][1]), FadeIn(note), run_time=0.7)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
