"""「과학 낱말 사전」 5학년 1학기 2단원 — 빛의 성질 (낱말 6개: 빛, 빛의 직진, 그림자, 빛의 반사,
볼록 렌즈 · 오목 렌즈, 빛의 굴절)

바탕: grade5/science/sem1/u2-1 ~ u2-6.html (원본 grade5/science/_build_tb/src/u2-*.html)
  빛(u2-1 '우리가 물체를 보려면 물체를 비추는 빛이 있어야 해요', 등대, 어둠상자, '빛이 전혀 없으면 오래 기다려도 보이지 않아요'),
  빛의 직진·그림자(u2-2 '빛이 곧게 나아가는 성질을 빛의 직진', '빛이 곧게 나아가다가 불투명한 물체를 만나면 더 이상 나아가지 못해 그림자가 생겨요',
    두 손전등 → 그림자 두 개),
  빛의 반사(u2-3 '빛이 직진하다가 거울에 부딪치면 나아가는 방향이 바뀌어요. 빛의 이러한 성질을 빛의 반사', '물체가 반사한 빛이 우리 눈에',
    잔잔한 호수 표면, 산꼭대기 거울),
  볼록 렌즈·오목 렌즈(u2-4 '렌즈는 투명한 유리나 플라스틱을 이용해 빛이 통과할 때 빛의 방향이 변하도록 한 기구', 볼록·오목 정의, 돋보기),
  빛의 굴절(u2-4 '빛이 직진하다가 서로 다른 물질의 경계에서 꺾여 나아가는 성질을 빛의 굴절', 공기 → 물 비스듬히, 수직이면 꺾이지 않음,
    u2-5 '거울이 빛을 반사하는 성질 … 렌즈에서 빛이 굴절하는 성질을 이용해 만든 기구', 확대경·현미경·망원경).
실제 그림: photos/w5u12/ (WANT.md)
미리보기: MEDIA=media_p/w5u12 ./render.sh w5u12 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u12
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Group, GrowArrow, Line, Rectangle, Transform,
                   VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s5u12 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def board(w=6.0, h=3.6, fill="#24304A"):
    return K.panel(w, h, fill=fill)


class W5U12(WordScene):
    GRADE, SEM = 5, 1
    UNIT = 2
    EP_TITLE = "빛의 성질"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["빛", "빛의 직진", "그림자", "빛의 반사", "볼록 렌즈 · 오목 렌즈", "빛의 굴절"],
                   "오늘은 빛의 성질 단원의 낱말 여섯 개를 배워요. 빛, 빛의 직진, 그림자, 빛의 반사, "
                   "볼록 렌즈와 오목 렌즈, 빛의 굴절이에요.", per_row=3)
        self.w_light()
        self.w_straight()
        self.w_shadow()
        self.w_reflect()
        self.w_lens()
        self.w_refract()
        self.compare()
        self.quiz([
            (["빛이 곧게 나아가는 성질"], "ㅂㅇ ㅈㅈ", "빛의 직진",
             "빛이 곧게 나아가는 성질을 무엇이라고 할까요?", "정답은 빛의 직진이에요."),
            (["빛이 직진하다가 거울에 부딪치면", "나아가는 방향이 바뀌는 성질"], "ㅂㅇ ㅂㅅ", "빛의 반사",
             "빛이 직진하다가 거울에 부딪치면 나아가는 방향이 바뀌는 성질은 무엇일까요?", "정답은 빛의 반사예요."),
            (["가운데 부분이 볼록하고", "가장자리로 갈수록 얇아지는 렌즈"], "ㅂㄹ ㄹㅈ", "볼록 렌즈",
             "가운데 부분이 볼록하고 가장자리로 갈수록 얇아지는 렌즈는 무엇일까요?", "정답은 볼록 렌즈예요."),
            (["빛이 직진하다가 서로 다른 물질의", "경계에서 꺾여 나아가는 성질"], "ㅂㅇ ㄱㅈ", "빛의 굴절",
             "빛이 직진하다가 서로 다른 물질의 경계에서 꺾여 나아가는 성질은 무엇일까요?", "정답은 빛의 굴절이에요."),
        ])
        self.closing(f"빛은 {o('직진')}하다가 거울에서 {b_('반사')}하고\n서로 다른 물질의 경계에서 {g('굴절')}해요",
                     next_preview="과학 낱말 사전 5학년 · 용해와 용액")
        self.wait(0.5)

    # ── 1. 빛 ──
    def w_light(self):
        self.word_intro(1, "빛", ["물체를 보려면", "물체를 비추는 빛이 있어야 해요"],
                        "첫 번째 낱말은 빛이에요. 빛.",
                        "우리가 물체를 보려면 물체를 비추는 빛이 있어야 해요.",
                        sub_mean=f"물체를 보려면 {o('빛')}이 있어야 해요")
        ph = F.photo("w5u12/lighthouse", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "밤바다의 등대", size=32)
        self.say("밤바다에서 등대가 필요한 까닭",
                 "등대에서 나오는 빛이 어두운 바다를 밝히고, 배가 육지의 위치를 알 수 있게 해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        bx = VGroup(K.peep_view(False, r=1.1), K.peep_view(True, r=1.1, obj=K.apple(0.8))).arrange(RIGHT, buff=0.5)
        lb = VGroup(T("손전등을 끄면", 28), T("손전등을 켜면", 28))
        for t, b in zip(lb, bx):
            t.next_to(b, DOWN, buff=0.15)
        grp = VGroup(bx, lb).move_to([3.45, 0.5, 0])
        self.say("어둠상자 속의 물체",
                 "어둠상자 속의 물체는 손전등을 켜지 않으면 보이지 않고, 손전등을 켜면 보여요. 빛이 전혀 없으면 오래 기다려도 보이지 않아요.")
        self.play(FadeIn(grp), run_time=0.6)
        self.settle()
        self.repeat("빛")

    # ── 2. 빛의 직진 ──
    def w_straight(self):
        self.word_intro(2, "빛의 직진", ["빛이 곧게 나아가는 성질"],
                        "두 번째 낱말은 빛의 직진이에요. 빛의 직진.",
                        "햇빛이나 레이저 지시기의 빛은 곧게 나아가요. 이처럼 빛이 곧게 나아가는 성질을 빛의 직진이라고 해요.",
                        sub_mean=f"빛이 {o('곧게')} 나아가요")
        ph = F.photo("w5u12/sun_rays", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "구름 사이로 내려오는 햇빛", size=30)
        self.say("구름 사이로 내려오는 햇빛", "구름 사이로 내려오는 햇빛이 곧게 나아가요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        bd = board(5.8, 3.4).move_to([3.45, 0.45, 0])
        lz = K.laser(0.9).move_to(bd.get_left() + RIGHT * 0.9)
        r = K.ray([lz.get_right() + RIGHT * 0.05, bd.get_right() + LEFT * 0.3])
        cap = T("레이저 지시기의 빛", 28).next_to(bd, DOWN, buff=0.2)
        self.say("레이저 지시기의 빛도 곧게", "레이저 지시기의 빛도 곧게 나아가요.")
        self.play(FadeIn(bd), FadeIn(lz), FadeIn(cap), run_time=0.5)
        self.play(Create(r), run_time=0.8)
        self.settle()
        self.repeat("빛의 직진")

    # ── 3. 그림자 ──
    def w_shadow(self):
        self.word_intro(3, "그림자", ["빛이 곧게 나아가다가 불투명한 물체를 만나면", "더 이상 나아가지 못해 생겨요"],
                        "세 번째 낱말은 그림자예요. 그림자.",
                        "빛이 곧게 나아가다가 불투명한 물체를 만나면 더 이상 나아가지 못해 그림자가 생겨요.",
                        sub_mean=f"빛이 막혀서 {o('그림자')}가 생겨요")
        fl = K.flashlight(True, 1.1).move_to([-4.8, 0.5, 0])
        obj = K.stand_obj(0.5, 1.2).move_to([-0.8, 0.5, 0])
        scr = Rectangle(width=0.25, height=3.6, fill_color=PAPER, fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([4.6, 0.5, 0])
        top = obj.get_top()
        bot = obj.get_bottom()
        src = fl.get_right()
        k1 = (4.47 - src[0]) / (top[0] - src[0])
        y1 = src[1] + (top[1] - src[1]) * k1
        y2 = src[1] + (bot[1] - src[1]) * k1
        sh = Rectangle(width=0.22, height=abs(y1 - y2), fill_color="#3A3A44", fill_opacity=1, stroke_width=0).move_to([4.47, (y1 + y2) / 2, 0])
        rays = VGroup(K.ray([src, [4.47, y1, 0]], col="#F4C542", sw=4, tips=False),
                      K.ray([src, [4.47, y2, 0]], col="#F4C542", sw=4, tips=False))
        self.say("손전등 · 물체 · 스크린",
                 "손전등의 빛이 곧게 나아가다가 불투명한 물체를 만나면, 물체 뒤에 그림자가 생겨요.")
        self.play(FadeIn(fl), FadeIn(obj), FadeIn(scr), run_time=0.5)
        self.play(FadeIn(rays), FadeIn(sh), run_time=0.8)
        lb = VGroup(T("손전등", 28).next_to(fl, DOWN, buff=0.3), T("물체", 28).next_to(obj, DOWN, buff=0.2),
                    T("그림자", 28, ORANGE).next_to(scr, DOWN, buff=0.2))
        self.play(FadeIn(lb), run_time=0.4)
        self.settle()
        nt = text_card(["물체에 두 개의 손전등을 비추면 그림자도 두 개 생겨요"], size=32).move_to([0, -2.0, 0])
        self.say("손전등이 두 개면 그림자도 두 개",
                 "물체에 두 개의 손전등을 비추면 그림자도 두 개 생겨요. 두 손전등에서 나온 빛이 각각 곧게 나아가다가 물체에 막혀 그림자를 만들기 때문이에요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("그림자")

    # ── 4. 빛의 반사 ──
    def w_reflect(self):
        self.word_intro(4, "빛의 반사", ["빛이 직진하다가 거울에 부딪치면", "나아가는 방향이 바뀌는 성질"],
                        "네 번째 낱말은 빛의 반사예요. 빛의 반사.",
                        "빛이 직진하다가 거울에 부딪치면 나아가는 방향이 바뀌어요. 빛의 이러한 성질을 빛의 반사라고 해요.",
                        sub_mean=f"거울에 부딪쳐 {o('방향이 바뀌어요')}")
        bd = board(6.0, 3.6).move_to([-3.3, 0.35, 0])
        c = bd.get_center()
        mir = K.plane_mirror(c + np.array([1.9, -1.2, 0]), c + np.array([1.9, 1.2, 0]))
        hit = c + np.array([1.85, 0.0, 0])
        lz = K.laser(0.75).rotate(-0.45).move_to(c + np.array([-2.0, 1.05, 0]))
        r = K.ray([c + np.array([-1.5, 0.82, 0]), hit, c + np.array([-1.5, -0.82, 0])])
        cap = T("위에서 본 모습", 26).next_to(bd, DOWN, buff=0.15)
        self.say("레이저 지시기의 빛을 평면거울에",
                 "레이저 지시기의 빛을 평면거울에 비추면, 빛이 거울에 부딪쳐 나아가는 방향이 바뀌어요.")
        self.play(FadeIn(bd), FadeIn(mir), FadeIn(lz), FadeIn(cap), run_time=0.5)
        self.play(Create(r), run_time=1.0)
        ph = F.photo("w5u12/lake_reflection", width=6.0).move_to([3.4, 0.35, 0])
        c2 = F.caption(ph, "잔잔한 호수에 비친 경치", size=28)
        self.say("잔잔한 호수의 표면", "잔잔한 호수의 표면에 주변 경치가 비쳐요. 거울처럼 빛의 반사가 일어나는 현상이에요.")
        self.play(FadeIn(ph), FadeIn(c2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card(["우리가 물체를 볼 수 있는 까닭은", f"물체가 {o('반사')}한 빛이 우리 눈에 들어오기 때문이에요"], size=38).move_to([0, 0.4, 0])
        self.say("물체를 볼 수 있는 까닭",
                 "우리가 물체를 볼 수 있는 까닭은 물체가 반사한 빛이 우리 눈에 들어오기 때문이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("빛의 반사")

    # ── 5. 볼록 렌즈 · 오목 렌즈 ──
    def w_lens(self):
        self.word_intro(5, "볼록 렌즈 · 오목 렌즈", ["렌즈는 빛이 통과할 때", "빛의 방향이 변하도록 한 기구"],
                        "다섯 번째 낱말은 볼록 렌즈와 오목 렌즈예요. 볼록 렌즈, 오목 렌즈.",
                        "렌즈는 투명한 유리나 플라스틱을 이용해 빛이 통과할 때 빛의 방향이 변하도록 한 기구예요.",
                        sub_mean=f"{o('렌즈')}: 빛의 방향이 변하도록 한 기구", head_size=48)
        cv = VGroup(*[K.lens_icon(k, 1.3) for k in ("bi", "pl", "me")]).arrange(RIGHT, buff=0.5)
        cc = VGroup(*[K.lens_icon(k, 1.3) for k in ("bc", "pc", "mc")]).arrange(RIGHT, buff=0.5)
        t1 = text_card([o("볼록 렌즈"), "가운데 부분이 볼록하고", "가장자리로 갈수록 얇아지는 렌즈"], size=30, w=5.8)
        t2 = text_card([b_("오목 렌즈"), "가운데 부분이 오목하고", "가장자리로 갈수록 두꺼워지는 렌즈"], size=30, w=5.8)
        g1 = VGroup(cv, t1).arrange(DOWN, buff=0.35).move_to([-3.3, 0.05, 0])
        g2 = VGroup(cc, t2).arrange(DOWN, buff=0.35).move_to([3.3, 0.05, 0])
        self.say(f"{o('볼록 렌즈')}: 가운데가 볼록",
                 "볼록 렌즈는 가운데 부분이 볼록하고 가장자리로 갈수록 얇아지는 렌즈예요.")
        self.play(FadeIn(g1), run_time=0.6)
        self.settle()
        self.say(f"{b_('오목 렌즈')}: 가운데가 오목",
                 "오목 렌즈는 가운데 부분이 오목하고 가장자리로 갈수록 두꺼워지는 렌즈예요.")
        self.play(FadeIn(g2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = VGroup(K.ant(1.6), K.magnifier(1.1).shift(RIGHT * 0.3 + UP * 0.2)).move_to([-3.2, 0.5, 0])
        c1 = T("돋보기로 본 개미", 30).next_to(ph, DOWN, buff=0.4)
        self.say("돋보기로 크게 확대해서 봐요",
                 "돋보기로 물체를 관찰하면 물체가 크게 확대되어 보여요. 작은 곤충이나 식물의 잎을 관찰할 때 확대경으로 크게 볼 수 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        cards = VGroup(*[K.pic_card(f(), n) if hasattr(K, "pic_card") else VGroup(f(), T(n, 26)).arrange(DOWN, buff=0.15)
                         for f, n in ((K.loupe, "확대경"), (K.microscope, "현미경"), (K.telescope, "망원경"))])
        cards.arrange(RIGHT, buff=0.35)
        cards.scale_to_fit_width(5.8).move_to([3.45, 0.6, 0])
        nt = text_card(["물체의 크기를 다르게 보거나", "멀리 있는 물체를 잘 보기 위해 렌즈를 사용해요"], size=26, w=6.2).move_to([3.45, -1.3, 0])
        self.say("렌즈를 이용한 기구",
                 "물체의 크기를 다르게 보거나 멀리 있는 물체를 잘 보기 위해 렌즈를 사용해요.")
        self.play(FadeIn(cards, lag_ratio=0.2), FadeIn(nt), run_time=0.8)
        self.settle()
        self.repeat("볼록 렌즈, 오목 렌즈", "다시 한번 말해 봐요. 볼록 렌즈, 오목 렌즈.")

    # ── 6. 빛의 굴절 ──
    def w_refract(self):
        self.word_intro(6, "빛의 굴절", ["빛이 직진하다가 서로 다른 물질의", "경계에서 꺾여 나아가는 성질"],
                        "마지막 여섯 번째 낱말은 빛의 굴절이에요. 빛의 굴절.",
                        "빛이 직진하다가 서로 다른 물질의 경계에서 꺾여 나아가는 성질을 빛의 굴절이라고 해요.",
                        sub_mean=f"경계에서 {o('꺾여')} 나아가요")
        bd = board(6.0, 3.6, fill="#DDEFF8").move_to([-3.3, 0.35, 0])
        c = bd.get_center()
        water = Rectangle(width=6.0, height=1.8, fill_color="#7CC0E8", fill_opacity=0.85, stroke_width=0).move_to(c + DOWN * 0.9)
        surf = Line(c + LEFT * 3.0, c + RIGHT * 3.0, stroke_color="#1C6FA8", stroke_width=5)
        r = K.ray([c + np.array([-2.0, 1.6, 0]), c, c + np.array([0.75, -1.65, 0])])
        ghost = K.dashed(c, c + np.array([1.65, -1.32, 0]), col=INK)
        la = VGroup(T("공기", 26).move_to(c + np.array([2.3, 1.3, 0])), T("물", 26).move_to(c + np.array([2.3, -1.3, 0])))
        self.say("공기에서 물로 비스듬히",
                 "빛이 공기 중에서 물로 비스듬히 들어갈 때 나아가는 방향이 꺾여요.")
        self.play(FadeIn(bd), FadeIn(water), FadeIn(surf), FadeIn(la), run_time=0.5)
        self.play(Create(r), FadeIn(ghost), run_time=1.0)
        ph = F.photo("w5u12/straw_glass", width=6.0).move_to([3.4, 0.35, 0])
        c2 = F.caption(ph, "물에 꽂은 빨대가 꺾여 보여요", size=28)
        self.play(FadeIn(ph), FadeIn(c2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        rows = VGroup(text_card(["빛을 렌즈에 비추면 빛이 렌즈를 통과하면서", "나아가는 방향이 꺾여요"], size=34),
                      text_card(["렌즈에서 빛이 굴절하는 성질을 이용해 만든 기구를", "일상생활에서 유용하게 이용해요"], size=34))
        rows.arrange(DOWN, buff=0.35).move_to([0, 0.4, 0])
        self.say("렌즈와 빛의 굴절",
                 "빛을 렌즈에 비추면 빛이 렌즈를 통과하면서 나아가는 방향이 꺾여요. 렌즈에서 빛이 굴절하는 성질을 이용해 만든 기구를 "
                 "일상생활에서 유용하게 이용해요.")
        self.play(FadeIn(rows, lag_ratio=0.3), run_time=0.8)
        self.settle()
        self.repeat("빛의 굴절")

    # ── 직진 · 반사 · 굴절 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        cards = VGroup(*[text_card(l, size=38, w=4.2) for l in
                         ([o("빛의 직진"), "곧게 나아가요", "그림자"],
                          [b_("빛의 반사"), "거울에 부딪쳐", "방향이 바뀌어요"],
                          [g("빛의 굴절"), "다른 물질의 경계에서", "꺾여 나아가요"])])
        cards.arrange(RIGHT, buff=0.3, aligned_edge=UP).move_to([0, 0.4, 0])
        self.say("빛의 직진 · 반사 · 굴절",
                 "지금까지 배운 빛의 성질이에요. 빛은 곧게 나아가고, 거울에 부딪치면 방향이 바뀌고, 서로 다른 물질의 경계에서 꺾여 나아가요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        clear_stage(self)


class w5u12(W5U12):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
