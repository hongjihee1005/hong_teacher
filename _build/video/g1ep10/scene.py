"""「수학 원리 돋보기」 1학년 10화 — 덧셈·뺄셈 이야기 만들기 (1-1 3단원 덧셈과 뺄셈 4차시, 화 코드 1-1-3-b)

공원 그림 한 장에서 이야기 만들기: 더 오는 이야기(늘어남) · 함께 있는 이야기(합침) · 떠나는 이야기(줄어듦)
· 견주는 이야기(몇 개 더 많은지) → 이야기 속 '모두, 남은, 더 많은' 같은 말 찾기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon, Rectangle,
                   RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, kid


def bird(c=BLUE, s=1.0):
    body = Circle(radius=0.26 * s, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)
    beak = Polygon([0.24 * s, 0.04 * s, 0], [0.44 * s, -0.02 * s, 0], [0.24 * s, -0.1 * s, 0], fill_color=YELLOW, fill_opacity=1, stroke_color=INK, stroke_width=2)
    eye = Circle(radius=0.04 * s, fill_color=INK, fill_opacity=1, stroke_width=0).move_to([0.1 * s, 0.08 * s, 0])
    return VGroup(body, beak, eye)


def duck(s=1.0):
    return bird(YELLOW, s)


def tree():
    trunk = Rectangle(width=0.5, height=1.6, fill_color="#8B5A2B", fill_opacity=1, stroke_color=INK, stroke_width=3)
    top = Circle(radius=1.3, fill_color="#7CC36B", fill_opacity=1, stroke_color=INK, stroke_width=3).next_to(trunk, UP, buff=-0.3)
    return VGroup(trunk, top)


def story_box(txt, y=-1.7):
    t = M(txt, 46)
    r = RoundedRectangle(width=t.width + 0.8, height=t.height + 0.5, corner_radius=0.25, fill_color="#FFFFFF", fill_opacity=0.9,
                         stroke_color=SOFT, stroke_width=3)
    return VGroup(r, t).move_to([0, y, 0])


class G1Ep10(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 10
    EP_TITLE = "덧셈·뺄셈 이야기 만들기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.come()
        self.together()
        self.leave()
        self.compare()
        self.words()
        self.practice()
        self.practice2()
        self.closing(f"{b('늘어나거나 합쳐지면')} 덧셈 이야기\n{o('줄어들거나 견주면')} 뺄셈 이야기",
                     next_preview="1학년 11화 · 덧셈은 언제 할까?")
        self.wait(0.5)

    def come(self):
        self.section("더 오는 이야기")
        tr = tree().move_to([-3.6, 0.6, 0])
        bs = VGroup(*[bird(BLUE) for _ in range(3)]).arrange(RIGHT, buff=0.25).move_to(tr[1].get_center() + UP * 0.1)
        self.say("나무에 새 3마리", "공원 나무에 새 3마리가 앉아 있어요.")
        self.play(FadeIn(tr), FadeIn(bs, lag_ratio=0.2), run_time=0.8)
        new = VGroup(*[bird(ORANGE) for _ in range(2)]).arrange(RIGHT, buff=0.25).move_to([3.5, 2.2, 0])
        self.say("2마리가 더 날아왔어요", "그때 새 2마리가 더 날아왔어요.")
        self.play(FadeIn(new, shift=LEFT * 0.4), run_time=0.6)
        self.play(new.animate.next_to(bs, DOWN, buff=0.25), run_time=1.0)
        st = story_box(f"새 3마리가 있었는데 2마리가 {b('더 날아왔어요')}.\n새는 {b('모두')} 몇 마리일까요?")
        self.say("이야기를 만들어요", "새 3마리가 있었는데 2마리가 더 날아왔어요. 새는 모두 몇 마리일까요? 수가 늘어나는 덧셈 이야기예요.")
        self.play(FadeIn(st), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def together(self):
        self.section("함께 있는 이야기")
        boys = VGroup(*[kid(BLUE, 1.0) for _ in range(4)]).arrange(RIGHT, buff=0.3).move_to([-3.0, 0.9, 0])
        girls = VGroup(*[kid(RED, 1.0) for _ in range(2)]).arrange(RIGHT, buff=0.3).move_to([2.6, 0.9, 0])
        self.say("미끄럼틀 앞 친구들", "미끄럼틀 앞에 파란 옷 친구 4명과 빨간 옷 친구 2명이 있어요.")
        self.play(FadeIn(boys, lag_ratio=0.1), FadeIn(girls, lag_ratio=0.1), run_time=0.8)
        st = story_box(f"파란 옷 4명과 빨간 옷 2명이 있어요.\n친구들은 {b('모두')} 몇 명일까요?")
        self.say("두 묶음을 합쳐요", "파란 옷 4명과 빨간 옷 2명. 친구들은 모두 몇 명일까요? 두 묶음을 합치는 것도 덧셈 이야기예요.")
        self.play(FadeIn(st), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def leave(self):
        self.section("떠나는 이야기")
        pond = RoundedRectangle(width=7.0, height=2.2, corner_radius=1.0, fill_color="#BFE3F5", fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([0, 1.0, 0])
        ds = VGroup(*[duck() for _ in range(5)]).arrange(RIGHT, buff=0.45).move_to(pond)
        self.say("연못에 오리 5마리", "연못에 오리 5마리가 놀고 있어요.")
        self.play(FadeIn(pond), FadeIn(ds, lag_ratio=0.1), run_time=0.8)
        self.say("2마리가 떠났어요", "그런데 오리 2마리가 물 밖으로 나갔어요.")
        self.play(ds[3].animate.shift(RIGHT * 4.5 + UP * 0.5).set_opacity(0.2), ds[4].animate.shift(RIGHT * 4.5 + DOWN * 0.2).set_opacity(0.2), run_time=1.0)
        st = story_box(f"오리 5마리 중에서 2마리가 {o('나갔어요')}.\n연못에 {o('남은')} 오리는 몇 마리일까요?")
        self.say("남은 것을 묻는 이야기", "오리 5마리 중에서 2마리가 나갔어요. 연못에 남은 오리는 몇 마리일까요? 수가 줄어드는 뺄셈 이야기예요.")
        self.play(FadeIn(st), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("견주는 이야기")
        kids = VGroup(*[kid(GREEN, 1.0) for _ in range(5)]).arrange(RIGHT, buff=0.45).move_to([0, 1.6, 0])
        balls = VGroup(*[dot(ORANGE, 0.3) for _ in range(3)])
        for k, bb in enumerate(balls):
            bb.next_to(kids[k], DOWN, buff=0.35)
        lines = VGroup(*[Line(kids[k].get_bottom(), balls[k].get_top(), color=SOFT, stroke_width=3) for k in range(3)])
        self.say("친구 5명, 공 3개", "친구 5명과 공 3개가 있어요. 하나씩 짝을 지어 볼까요?")
        self.play(FadeIn(kids, lag_ratio=0.1), FadeIn(balls, lag_ratio=0.1), run_time=0.8)
        self.play(Create(lines), run_time=0.6)
        st = story_box(f"친구는 공보다 몇 명 {o('더 많을까요')}?", -1.4)
        self.say("몇 명 더 많을까요?", "친구 5명, 공 3개. 친구는 공보다 몇 명 더 많을까요? 두 수를 견주는 것도 뺄셈 이야기예요.")
        self.play(FadeIn(st), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def words(self):
        self.section("이야기 속 말 찾기")
        left = VGroup(T("덧셈 이야기", 50, BLUE), M(f"{b('더 오면')} · {b('모두')} · {b('합하면')}", 46)).arrange(DOWN, buff=0.35).move_to([-3.4, 0.6, 0])
        right = VGroup(T("뺄셈 이야기", 50, ORANGE), M(f"{o('가면')} · {o('남은')} · {o('더 많은')}", 46)).arrange(DOWN, buff=0.35).move_to([3.4, 0.6, 0])
        self.say("어떤 말이 나오면 덧셈? 뺄셈?", "이야기에 나오는 말을 잘 들으면 덧셈인지 뺄셈인지 알 수 있어요.")
        self.play(FadeIn(left, shift=RIGHT * 0.2), run_time=0.7)
        self.play(FadeIn(right, shift=LEFT * 0.2), run_time=0.7)
        self.say("모두·합하면 / 남은·더 많은", "더 오면, 모두, 합하면 같은 말은 덧셈 이야기에, 가면, 남은, 더 많은 같은 말은 뺄셈 이야기에 자주 나와요.")
        self.wait(1.8)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        bs = VGroup(*[bird(BLUE) for _ in range(4)]).arrange(RIGHT, buff=0.4).move_to([0, 1.6, 0])
        q = M(f"새 4마리 중에서 1마리가 날아갔어요.\n덧셈 이야기일까요, 뺄셈 이야기일까요?", 52).move_to([0, -0.4, 0])
        self.say("덧셈? 뺄셈?", "해 볼까요? 새 4마리 중에서 1마리가 날아갔어요. 덧셈 이야기일까요, 뺄셈 이야기일까요?")
        self.play(FadeIn(bs), FadeIn(q), run_time=0.7)
        self.play(bs[3].animate.shift(UP * 1.0 + RIGHT * 2.0).set_opacity(0.2), run_time=0.8)
        self.wait(0.4)
        self.pause_screen(5)
        self.settle()
        a = M(f"수가 줄어들어요 → {o('뺄셈 이야기')}", 56).move_to([0, -2.0, 0])
        self.say(f"{o('뺄셈 이야기')}", "새가 날아가서 수가 줄어들었으니 뺄셈 이야기예요. 남은 새는 몇 마리일까요?")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        a1 = VGroup(*[dot(RED, 0.3) for _ in range(3)]).arrange(RIGHT, buff=0.25)
        a2 = VGroup(*[dot(GREEN, 0.3) for _ in range(4)]).arrange(RIGHT, buff=0.25)
        pic = VGroup(a1, a2).arrange(RIGHT, buff=1.0).move_to([0, 1.4, 0])
        q = M(f"빨간 사과 3개와 초록 사과 4개로\n{b('덧셈 이야기')}를 만들어 보세요", 54).move_to([0, -0.3, 0])
        self.say("덧셈 이야기를 만들어 보세요", "하나 더 해 볼까요? 빨간 사과 3개와 초록 사과 4개를 보고 덧셈 이야기를 만들어 보세요.")
        self.play(FadeIn(pic), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = story_box(f"빨간 사과 3개와 초록 사과 4개가 있어요.\n사과는 {b('모두')} 몇 개일까요?", -0.3)
        self.say("예: 사과는 모두 몇 개?", "이렇게 만들 수 있어요. 빨간 사과 3개와 초록 사과 4개가 있어요. 사과는 모두 몇 개일까요? 여러분이 만든 이야기도 친구에게 들려주세요.")
        self.play(FadeOut(q), FadeIn(a), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
