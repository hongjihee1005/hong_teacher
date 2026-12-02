"""「과학 낱말 사전」 5학년 1학기 3단원 — 용해와 용액 (낱말 5개: 용해, 용매 · 용질, 용액, 용액의 진하기, 염도)

바탕: grade5/science/sem1/u3-1 ~ u3-6.html (원본 grade5/science/_build_tb/src/u3-*.html)
  용해·용매·용질·용액(u3-1 정리 '용해: 설탕이 물에 녹는 것처럼 어떤 물질이 다른 물질에 녹아 골고루 섞이는 현상', '용매: 물처럼 다른 물질을 녹이는 물질',
    '용질: 설탕처럼 용매에 녹는 물질', '용액: 설탕물처럼 용매와 용질이 골고루 섞여 있는 물질 — 색깔이나 맛 등의 성질이 일정하고, 뜨거나 가라앉는 것이 없어요',
    도입 소금·후춧가루, 흙탕물·미숫가루 물은 용액이 아님, 공기처럼 기체로 된 용액),
  용해 전후 무게(u3-2 '용해되기 전과 용해된 후의 무게가 같아요', '눈에 보이지 않을 정도로 작게 변해 물속에 골고루 섞여'),
  용해되는 양(u3-3 '용질의 종류, 물의 온도', 설탕 > 소금 > 백반, '차가운 물보다 따뜻한 물에 더 많이 용해돼요'),
  용액의 진하기(u3-4 '같은 양의 용매에 용해된 용질의 양이 많고 적은 정도', '용액이 진할수록 물체가 더 높이 떠올라요', 사해),
  염도(u3-4 '디지털 염도계(염도: 물에 소금이 녹아 있는 정도)', 음식의 간·수족관), u3-5·6 생활 속 용액.
실제 그림: photos/w5u13/ (WANT.md)
미리보기: MEDIA=media_p/w5u13 ./render.sh w5u13 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u13
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Group, GrowArrow, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s5u13 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def beaker(x, y, level=1.4, col=None, w=1.8, h=2.2, kind="beaker"):
    gl = K.Glass(x, y, w, h, kind)
    grp = VGroup(gl.glass(), gl.liquid(level, col or K.WATER))
    grp.gl = gl
    return grp


class W5U13(WordScene):
    GRADE, SEM = 5, 1
    UNIT = 3
    EP_TITLE = "용해와 용액"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["용해", "용매 · 용질", "용액", "용액의 진하기", "염도"],
                   "오늘은 용해와 용액 단원의 낱말 다섯 개를 배워요. 용해, 용매와 용질, 용액, 용액의 진하기, 염도예요.",
                   per_row=3)
        self.w_dissolve()
        self.w_solvent()
        self.w_solution()
        self.compare()
        self.w_conc()
        self.w_salinity()
        self.quiz([
            (["어떤 물질이 다른 물질에 녹아", "골고루 섞이는 현상"], "ㅇㅎ", "용해",
             "어떤 물질이 다른 물질에 녹아 골고루 섞이는 현상은 무엇일까요?", "정답은 용해예요."),
            (["설탕처럼 용매에 녹는 물질"], "ㅇㅈ", "용질",
             "설탕처럼 용매에 녹는 물질은 무엇일까요?", "정답은 용질이에요."),
            (["설탕물처럼 용매와 용질이", "골고루 섞여 있는 물질"], "ㅇㅇ", "용액",
             "설탕물처럼 용매와 용질이 골고루 섞여 있는 물질은 무엇일까요?", "정답은 용액이에요."),
            (["같은 양의 용매에 용해된 용질의 양이", "많고 적은 정도"], "ㅇㅇㅇ ㅈㅎㄱ", "용액의 진하기",
             "같은 양의 용매에 용해된 용질의 양이 많고 적은 정도를 무엇이라고 할까요?", "정답은 용액의 진하기예요."),
        ])
        self.closing(f"{b_('용질')}이 {b_('용매')}에 녹는 {o('용해')}, 골고루 섞인 {g('용액')}\n우리는 생활에서 다양한 용액을 이용해요",
                     next_preview="과학 낱말 사전 5학년 · 우리 몸의 구조와 기능")
        self.wait(0.5)

    # ── 1. 용해 ──
    def w_dissolve(self):
        self.word_intro(1, "용해", ["어떤 물질이 다른 물질에 녹아", "골고루 섞이는 현상"],
                        "첫 번째 낱말은 용해예요. 용해.",
                        "설탕이 물에 녹는 것처럼 어떤 물질이 다른 물질에 녹아 골고루 섞이는 현상을 용해라고 해요.",
                        sub_mean=f"녹아서 {o('골고루')} 섞여요")
        ph = F.photo("w5u13/sugar_cube", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "물에 녹는 각설탕", size=30)
        self.say("각설탕이 물에 녹아요", "각설탕을 물에 넣으면 각설탕이 물에 녹아요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        a = beaker(1.9, -0.4, 1.4)
        b = beaker(4.7, -0.4, 1.4)
        b.add(b.gl.float_dots(1.4))
        la = VGroup(T("소금", 30).next_to(a, UP, buff=0.15), T("후춧가루", 30).next_to(b, UP, buff=0.15))
        nt = text_card(["소금은 물에 녹고,", "후춧가루는 물에 녹지 않아요"], size=28, w=5.6).move_to([3.3, -1.75, 0])
        self.say("소금은 녹고 후춧가루는 녹지 않아요", "물에 소금과 후춧가루를 넣고 저어 보면, 소금은 물에 녹고, 후춧가루는 물에 녹지 않아요.")
        self.play(FadeIn(a), FadeIn(b), FadeIn(la), FadeIn(nt), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt2 = text_card([f"용해되기 전과 용해된 후의 무게가 {o('같아요')}"], size=40).move_to([0, 0.9, 0])
        nt3 = text_card(["각설탕이 눈에 보이지 않을 정도로 작게 변해", "물속에 골고루 섞여 있기 때문이에요"], size=34).move_to([0, -0.9, 0])
        self.say(f"용해 전과 후의 무게는 {o('같아요')}",
                 "전자저울로 재어 보면 각설탕이 물에 용해되기 전과 용해된 후의 무게가 같아요. 각설탕이 눈에 보이지 않을 정도로 작게 변해 "
                 "물속에 골고루 섞여 있기 때문이에요.")
        self.play(FadeIn(nt2), FadeIn(nt3, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("용해")

    # ── 2. 용매 · 용질 ──
    def w_solvent(self):
        self.word_intro(2, "용매 · 용질", ["용매: 물처럼 다른 물질을 녹이는 물질", "용질: 설탕처럼 용매에 녹는 물질"],
                        "두 번째 낱말은 용매와 용질이에요. 용매, 용질.",
                        "물처럼 다른 물질을 녹이는 물질을 용매, 설탕처럼 용매에 녹는 물질을 용질이라고 해요.",
                        sub_mean=f"{b_('용매')}는 녹이고, {o('용질')}은 녹아요")
        w = beaker(-3.4, -1.9, 1.5, w=2.0, h=2.2)
        s = VGroup(K.sugar_cube(0.6), K.sugar_cube(0.6)).arrange(RIGHT, buff=0.15).move_to([0, -1.2, 0])
        lw = text_card([b_("용매"), "물"], size=34, w=3.0).next_to(w, UP, buff=0.3)
        ls = text_card([o("용질"), "설탕"], size=34, w=3.0).next_to(s, UP, buff=0.75)
        sol = beaker(3.4, -1.9, 1.5, col="#D7ECF7", w=2.0, h=2.2)
        lsol = text_card([g("용액"), "설탕물"], size=34, w=3.0).next_to(sol, UP, buff=0.3)
        plus = T("+", 60).move_to([-1.7, -0.9, 0])
        eq = T("→", 60).move_to([1.6, -0.9, 0])
        self.say(f"물 {b_('(용매)')} + 설탕 {o('(용질)')} → 설탕물 {g('(용액)')}",
                 "설탕을 물에 녹이면, 물은 용매, 설탕은 용질, 설탕물은 용액이에요.")
        self.play(FadeIn(w), FadeIn(lw), run_time=0.5)
        self.play(FadeIn(plus), FadeIn(s), FadeIn(ls), run_time=0.5)
        self.play(FadeIn(eq), FadeIn(sol), FadeIn(lsol), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        rows = VGroup(text_card([f"물에 용해되는 용질의 양은 {o('용질의 종류')}에 따라 달라요", "설탕 ＞ 소금 ＞ 백반"], size=34),
                      text_card([f"차가운 물보다 {r_('따뜻한 물')}에 더 많이 용해돼요"], size=34))
        rows.arrange(DOWN, buff=0.35).move_to([0, 0.4, 0])
        self.say("용해되는 용질의 양",
                 "물의 양이 같을 때 물에 용해되는 용질의 양에 영향을 주는 요인은 용질의 종류, 물의 온도예요. 온도가 같은 물 50밀리리터에 "
                 "설탕이 가장 많이, 백반이 가장 적게 용해돼요. 백반은 차가운 물보다 따뜻한 물에 더 많이 용해돼요.")
        self.play(FadeIn(rows, lag_ratio=0.3), run_time=0.8)
        self.settle()
        self.repeat("용매, 용질", "다시 한번 말해 봐요. 용매, 용질.")

    # ── 3. 용액 ──
    def w_solution(self):
        self.word_intro(3, "용액", ["설탕물처럼 용매와 용질이", "골고루 섞여 있는 물질"],
                        "세 번째 낱말은 용액이에요. 용액.",
                        "설탕물처럼 용매와 용질이 골고루 섞여 있는 물질을 용액이라고 해요.",
                        sub_mean=f"골고루 섞여 있는 {g('용액')}")
        nt = text_card([f"색깔이나 맛 등의 성질이 {o('일정')}하고,", f"뜨거나 가라앉는 것이 {o('없어요')}"], size=34, w=6.2).move_to([-3.3, 0.9, 0])
        self.say("용액의 특징", "용액은 색깔이나 맛 등의 성질이 일정하고, 뜨거나 가라앉는 것이 없어요.")
        self.play(FadeIn(nt), run_time=0.5)
        ph = F.photo("w5u13/muddy_water", width=6.0).move_to([3.4, 0.3, 0])
        c1 = F.caption(ph, "흙탕물은 용액이 아니에요", size=30)
        self.say("흙탕물은 용액일까요?",
                 "비가 온 뒤 고인 흙탕물은 용액이 아니에요. 시간이 지나면 흙이 바닥에 가라앉기 때문이에요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        nt2 = text_card(["용액은 모두 액체일까요?", "공기처럼 기체로 된 용액도 있어요"], size=30, w=6.2).move_to([-3.3, -1.2, 0])
        self.say("기체로 된 용액도 있어요", "용액은 모두 액체일까요? 아니요, 공기처럼 기체로 된 용액도 있어요.")
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup(*[K.pic_card(p, n, w=2.6, h=2.4, size=26) for p, n in
                         ((K.bottle("#E9D7A6", "", s=0.9), "식초"), (K.bottle("#6B3A22", "", s=0.9), "간장"),
                          (K.iv_bag(0.9), "링거액"), (K.eye_drop(0.9), "인공 눈물"))])
        cards.arrange(RIGHT, buff=0.3).move_to([0, 0.7, 0])
        nt3 = text_card([f"우리는 일상생활에서 다양한 {g('용액')}을 이용해요"], size=34).move_to([0, -1.7, 0])
        self.say("생활 속 용액",
                 "식초, 간장, 손 소독제, 인공 눈물, 구강 청결제, 식물 영양제, 스포츠 음료처럼 서로 다른 물질이 골고루 섞여 있는 다양한 용액이 "
                 "우리 곁에 있어요. 우리는 일상생활에서 다양한 용액을 이용해요.")
        self.play(FadeIn(cards, lag_ratio=0.2), FadeIn(nt3), run_time=0.8)
        self.settle()
        self.repeat("용액")

    # ── 용해 · 용매 · 용질 · 용액 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        cards = VGroup(*[text_card(l, size=34, w=3.1) for l in
                         ([o("용해"), "녹아 골고루", "섞이는 현상"], [b_("용매"), "녹이는 물질", "예: 물"],
                          [o("용질"), "녹는 물질", "예: 설탕"], [g("용액"), "골고루", "섞인 물질", "예: 설탕물"])])
        cards.arrange(RIGHT, buff=0.22, aligned_edge=UP).move_to([0, 0.4, 0])
        self.say("용해 · 용매 · 용질 · 용액",
                 "용해는 녹아 골고루 섞이는 현상, 용매는 녹이는 물질, 용질은 녹는 물질, 용액은 용매와 용질이 골고루 섞여 있는 물질이에요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        clear_stage(self)

    # ── 4. 용액의 진하기 ──
    def w_conc(self):
        self.word_intro(4, "용액의 진하기", ["같은 양의 용매에 용해된 용질의 양이", "많고 적은 정도"],
                        "네 번째 낱말은 용액의 진하기예요. 용액의 진하기.",
                        "같은 양의 용매에 용해된 용질의 양이 많고 적은 정도를 용액의 진하기라고 해요.",
                        sub_mean=f"용질의 양이 {o('많고 적은 정도')}")
        nt = text_card(["같은 양의 용매에 더 많은 용질이 녹아 있거나,", "같은 양의 용질이 더 적은 용매에 녹아 있는 용액일수록",
                        f"{o('진한 용액')}이에요"], size=34).move_to([0, 0.4, 0])
        self.say("진한 용액은?",
                 "같은 양의 용매에 더 많은 용질이 녹아 있거나, 같은 양의 용질이 더 적은 용매에 녹아 있는 용액일수록 진한 용액이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        a = beaker(-3.0, -1.6, 2.0, w=2.2, h=2.8)
        b = beaker(0.2, -1.6, 2.0, col="#E3F1FA", w=2.2, h=2.8)
        ta = K.tomato(0.3).move_to([-3.0, -1.6 + 0.4, 0])
        tb = K.tomato(0.3).move_to([0.2, -1.6 + 1.75, 0])
        la = VGroup(T("백설탕 다섯 숟가락", 26).next_to(a, DOWN, buff=0.12), T("백설탕 열다섯 숟가락", 26).next_to(b, DOWN, buff=0.12))
        nt2 = text_card([f"용액이 {o('진할수록')}", "물체가 더 높이", "떠올라요"], size=34, w=4.0).move_to([4.4, 0.0, 0])
        self.say(f"용액이 진할수록 물체가 {o('높이')} 떠올라요",
                 "같은 양의 물에 백설탕을 적게 녹인 용액과 많이 녹인 용액에 방울토마토를 넣으면, 용액이 진할수록 물체가 더 높이 떠올라요.")
        self.play(FadeIn(a), FadeIn(b), FadeIn(la), run_time=0.5)
        self.play(FadeIn(ta, shift=DOWN * 0.3), FadeIn(tb, shift=DOWN * 0.3), FadeIn(nt2), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w5u13/tomato_float", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "물과 진한 설탕물에 넣은 방울토마토", size=28)
        nt3 = text_card(["설탕물 바닥에 가라앉은", "방울토마토를 떠오르게 하려면", f"설탕을 더 녹여 {o('진하게')} 해요"], size=30, w=5.8).move_to([3.45, 0.3, 0])
        self.say("방울토마토를 떠오르게 하려면",
                 "방울토마토가 물에서는 가라앉고, 진한 설탕물에서는 떠올라요. 설탕을 더 녹이면 용액이 진해져 방울토마토가 떠올라요.")
        self.play(FadeIn(ph), FadeIn(c1), FadeIn(nt3), run_time=0.6)
        self.settle()
        self.repeat("용액의 진하기")

    # ── 5. 염도 ──
    def w_salinity(self):
        self.word_intro(5, "염도", ["물에 소금이 녹아 있는 정도"],
                        "마지막 다섯 번째 낱말은 염도예요. 염도.",
                        "염도는 물에 소금이 녹아 있는 정도예요.")
        sal = K.salinometer("", 1.4).move_to([-3.4, 0.3, 0])
        cap = T("디지털 염도계", 32).next_to(sal, DOWN, buff=0.25)
        self.say("디지털 염도계", "음식의 간을 맞추거나 수족관의 물을 확인할 때 디지털 염도계를 써요.")
        self.play(FadeIn(sal), FadeIn(cap), run_time=0.6)
        def pool(high, name, col):
            from manim import Rectangle
            box = Rectangle(width=2.6, height=1.9, fill_color="#EAF4FB", fill_opacity=1, stroke_color=INK, stroke_width=3)
            wat = Rectangle(width=2.6, height=1.0, fill_color=col, fill_opacity=0.9, stroke_width=0).align_to(box, DOWN)
            sw = K.swimmer(high, 1.0).move_to(wat.get_top() + (UP * 0.08 if high else DOWN * 0.15))
            return VGroup(VGroup(box, wat, sw), T(name, 26)).arrange(DOWN, buff=0.15)
        sea = VGroup(pool(False, "일반적인 바다", "#5DA9DB"), pool(True, "사해", "#7FBFB0")).arrange(RIGHT, buff=0.4)
        sea.scale_to_fit_width(5.6).move_to([3.3, 0.7, 0])
        nt = text_card(["사해는 소금이 많이 녹아 있어", "일반적인 바닷물보다 훨씬 진해요"], size=30, w=6.0).next_to(sea, DOWN, buff=0.25)
        self.say("사해에서는 몸이 쉽게 떠올라요",
                 "사해는 소금이 아주 많이 녹아 있어 일반적인 바닷물보다 훨씬 진해요. 그래서 사람의 몸이 쉽게 떠올라요.")
        self.play(FadeIn(sea), FadeIn(nt), run_time=0.6)
        self.settle()
        self.repeat("염도")


class w5u13(W5U13):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
