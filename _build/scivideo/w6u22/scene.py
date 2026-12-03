"""「과학 낱말 사전」 6학년 2학기 2단원 — 물질의 연소
(낱말 8개: 연소, 산소, 발화점, 연소의 조건, 푸른색 염화 코발트 종이, 석회수, 연소 생성물, 이산화 탄소)

바탕: grade6/science/sem2/u2-2 ~ u2-6.html (원본 grade6/science/_build_tb/src2/u2-*.html)
  연소(u2-2 '물질이 탈 때에는 빛과 열이 발생해요', u2-3 '물질이 산소와 만나 빛과 열을 내면서 타는 현상을 연소라고 해요'),
  산소(u2-3 실험 1: 묽은 과산화 수소수 + 아이오딘화 칼륨, '산소는 물질이 타는 것을 돕는 성질이 있기 때문에'),
  발화점(u2-3 실험 2: 철판 위 성냥의 머리 부분·나무 부분, '어떤 물질이 타기 시작하는 온도'),
  연소의 조건(u2-3 '탈 물질과 산소, 발화점 이상의 온도', 조건 켜고 끄기),
  푸른색 염화 코발트 종이·석회수·연소 생성물(u2-4 실험 1·2, 물과 이산화 탄소, 알코올도 같음),
  이산화 탄소(u2-5 생활 속 연소, 기후변화·해양 산성화 피해 사례, u2-6 배출량 줄이기).
실제 그림: photos/w6u22/ (WANT.md)
미리보기: MEDIA=media_p/w6u22 ./render.sh w6u22 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u22
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Indicate, Circumscribe, Rotate, Transform, VGroup, Dot)

from series_style import GREEN, INK, ORANGE, PAPER, SOFT, T, g, o
from scikit import RED, clear_stage
import kit_s6u22 as K
import kit_s4u24 as K4
import kit_s6u11 as K61
import firstkit as F
from kit_w3u2 import WordScene, text_card

O2 = "#2F6FD6"
PINK = "#D9536A"


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def bl(s):
    return f'<span foreground="{O2}">{s}</span>'


def pk(s):
    return f'<span foreground="{PINK}">{s}</span>'


WORDS = ["연소", "산소", "발화점", "연소의 조건", "푸른색 염화 코발트 종이", "석회수", "연소 생성물", "이산화 탄소"]


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


class W6U22(WordScene):
    GRADE, SEM = 6, 2
    UNIT = 2
    EP_TITLE = "물질의 연소"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 물질의 연소 단원의 낱말 여덟 개를 배워요. 연소, 산소, 발화점, 연소의 조건, "
                   "푸른색 염화 코발트 종이, 석회수, 연소 생성물, 이산화 탄소예요.",
                   per_row=2)
        self.w_burn()
        self.w_oxygen()
        self.w_ignite()
        self.w_cond()
        self.w_cobalt()
        self.w_lime()
        self.w_product()
        self.w_co2()
        self.quiz([
            (["물질이 산소와 만나 빛과 열을", "내면서 타는 현상"], "ㅇㅅ", "연소",
             "물질이 산소와 만나 빛과 열을 내면서 타는 현상을 무엇이라고 할까요?", "정답은 연소예요."),
            (["어떤 물질이 타기 시작하는 온도"], "ㅂㅎㅈ", "발화점",
             "어떤 물질이 타기 시작하는 온도를 무엇이라고 할까요?", "정답은 발화점이에요."),
            (["탈 물질, 산소,", "발화점 이상의 온도"], "ㅇㅅㅇ ㅈㄱ", "연소의 조건",
             "탈 물질, 산소, 발화점 이상의 온도처럼 물질이 연소하는 데 필요한 것을 무엇이라고 할까요?", "정답은 연소의 조건이에요."),
            (["이산화 탄소를 만나면", "뿌옇게 흐려지는 액체"], "ㅅㅎㅅ", "석회수",
             "이산화 탄소를 만나면 뿌옇게 흐려지는 액체는 무엇일까요?", "정답은 석회수예요."),
        ])
        self.closing(f"물질이 연소하려면 탈 물질, {bl('산소')}, {r_('발화점 이상의 온도')}가 필요해요\n"
                     f"연소하면 {bl('물')}과 {g('이산화 탄소')}가 생겨요",
                     next_preview="과학 낱말 사전 6학년 2학기 · 과학과 나의 진로")
        self.wait(0.5)

    # ── 1. 연소 ──
    def w_burn(self):
        self.word_intro(1, "연소", ["물질이 산소와 만나 빛과 열을", "내면서 타는 현상"],
                        "첫 번째 낱말은 연소예요. 연소.",
                        "물질이 산소와 만나 빛과 열을 내면서 타는 현상을 연소라고 해요.",
                        sub_mean=f"산소와 만나 {o('빛과 열')}을 내며 타요")
        fb = VGroup(K.candle(1.8, True, w=0.42, fs=1.4))
        ph = photo_or("w6u22/candle_flame", 5.6, fb).move_to([-3.3, -0.2, 0])
        t = text_card([f"초에 불을 붙이면", f"주변이 {o('환해지고')} {r_('따뜻해져요')}"], size=30, w=5.8).move_to([3.4, -0.2, 0])
        self.say(f"초에 불을 붙이면 주변이 {o('환해지고')} {r_('따뜻해져요')}",
                 "초에 불을 붙이면 주변이 어떻게 될까요? 주변이 환해지고 따뜻해져요.")
        self.play(FadeIn(ph), FadeIn(t), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup(
            K.case_card(VGroup(K.lamp_rays()), "빛", "불꽃 주변이\n밝아져요", w=3.6, h=3.6, size=28, head=40, col=ORANGE),
            K.case_card(K.heat_waves(3, 0.9), "열", "불꽃 주변이\n따뜻해져요", w=3.6, h=3.6, size=28, head=40, col=RED),
            K.case_card(VGroup(K.candle(1.3, False, w=0.3), K.candle(0.7, False, w=0.3).shift(RIGHT * 0.9)), "양이 줄어요",
                        "타는 물질의 양이\n줄어들어요", w=3.6, h=3.6, size=28, head=36),
        ).arrange(RIGHT, buff=0.35).move_to([0, -0.4, 0])
        self.say(f"양초와 알코올이 탈 때 {o('빛')}과 {r_('열')}이 발생해요",
                 "양초와 알코올이 탈 때 공통으로 빛과 열이 발생해요. 빛이 나서 불꽃 주변이 밝아지고, 열이 나서 따뜻해져요. "
                 "그리고 타는 물질의 양이 줄어들어요.")
        self.play(FadeIn(cards, lag_ratio=0.3), run_time=1.2)
        self.settle()
        self.say(f"물질이 {bl('산소')}와 만나 빛과 열을 내며 타는 현상 — {o('연소')}",
                 "이처럼 물질이 산소와 만나 빛과 열을 내면서 타는 현상이 연소예요. "
                 "탈 때 나는 빛으로 어두운 곳을 밝히고, 열로 주변을 따뜻하게 하거나 음식을 조리해요.")
        self.play(Indicate(cards[0], color=ORANGE, scale_factor=1.05), Indicate(cards[1], color=ORANGE, scale_factor=1.05), run_time=1.0)
        self.settle()
        self.repeat("연소")

    # ── 2. 산소 ──
    def w_oxygen(self):
        self.word_intro(2, "산소", ["물질이 타는 것을 돕는", "성질이 있는 기체"],
                        "두 번째 낱말은 산소예요. 산소.",
                        "산소는 물질이 타는 것을 돕는 성질이 있는 기체예요.",
                        sub_mean=f"물질이 타는 것을 {o('돕는')} 기체")
        y0 = -2.1
        base = K.table_top(7.0, y0).move_to([-2.8, y0 - 0.16, 0])
        c1 = K.candle(1.0, True, w=0.38, fs=0.95).shift([-4.6, y0, 0])
        c2 = K.candle(1.0, True, w=0.38, fs=0.95).shift([-1.7, y0, 0])
        bk = K.o2_beaker(True, 0.85).shift([-0.55, y0, 0])
        n1 = K.label("㉠ 양초만", INK, 26).move_to([-4.6, 1.3, 0])
        n2 = K.label("㉡ 양초 + 비커", INK, 26).move_to([-1.15, 1.3, 0])
        info = text_card(["비커: 묽은 과산화 수소수 +", "아이오딘화 칼륨", f"→ {bl('산소')}가 발생해요"], w=5.2, size=28).move_to([4.0, -0.4, 0])
        self.say("두 촛불을 아크릴 통으로 덮어 봐요",
                 "양초 두 개에 불을 붙이고, 한쪽에는 묽은 과산화 수소수와 아이오딘화 칼륨을 넣은 비커를 놓아요. 비커에서는 산소가 발생해요.")
        self.play(FadeIn(base), FadeIn(c1), FadeIn(c2), FadeIn(bk), FadeIn(n1), FadeIn(n2), FadeIn(info), run_time=0.9)
        cv1 = K.cover(2.4, 2.8, -4.6).shift(UP * y0)
        cv2 = K.cover(2.4, 2.8, -1.15).shift(UP * y0)
        self.play(FadeIn(cv1, shift=DOWN * 0.4), FadeIn(cv2, shift=DOWN * 0.4), run_time=0.8)
        self.settle()
        sm1 = K.smoke_curl(0.6).move_to([-4.6, c1.wick_top[1] + y0 + 0.4, 0])
        self.say(f"㉠ 양초만 덮은 촛불이 {r_('먼저 꺼져요')}",
                 "양초만 덮은 촛불 가가 먼저 꺼지고, 비커와 함께 덮은 촛불 나는 더 오래 타요.")
        self.play(FadeOut(c1.flame), FadeIn(sm1), Indicate(c2.flame, color=ORANGE), run_time=1.0)
        self.settle()
        why = text_card([f"{bl('산소')}는 물질이 타는 것을", f"{o('돕는')} 성질이 있어요"], w=5.2, size=30).move_to([4.0, -0.4, 0])
        self.say(f"{bl('산소')}는 물질이 타는 것을 {o('도와요')}",
                 "나가 더 오래 탄 까닭은 산소가 물질이 타는 것을 돕는 성질이 있기 때문이에요.")
        self.play(FadeOut(info), FadeIn(why, shift=LEFT * 0.2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        fire = VGroup(K.table_top(4.0, 0).set_opacity(0), K.campfire(True, 1.2)).move_to([-3.3, -0.6, 0])
        fan = K.label("부채질 → 공기(산소)를 불어 넣어요", O2, 26).move_to([-3.3, 1.1, 0])
        t = text_card([f"공기 중에 산소가 {o('많을수록')}", "연소가 활발하게 일어나요"], size=30, w=5.8).move_to([3.4, -0.3, 0])
        self.say(f"산소가 {o('많을수록')} 연소가 활발해요",
                 "불을 피울 때 부채질을 하면 불이 더 잘 타요. 공기 중에 산소가 많을수록 연소가 활발하게 일어나요.")
        self.play(FadeIn(fire), FadeIn(fan), FadeIn(t), run_time=0.8)
        self.settle()
        self.repeat("산소")

    # ── 3. 발화점 ──
    def w_ignite(self):
        self.word_intro(3, "발화점", ["어떤 물질이 타기 시작하는 온도"],
                        "세 번째 낱말은 발화점이에요. 발화점.",
                        "어떤 물질이 타기 시작하는 온도를 그 물질의 발화점이라고 해요.",
                        sub_mean=f"물질이 {o('타기 시작하는')} 온도")
        y0 = -2.15

        def rig(heat, head, wood):
            m = K.plate_rig(heat, head, wood, d=1.5).scale(1.0)
            m.shift([-2.6, y0 - m.get_bottom()[1], 0])
            return m
        base = K.table_top(6.6, y0).move_to([-2.6, y0 - 0.16, 0])
        rg = rig(0.0, "raw", "raw")
        lh = K.label("성냥의 머리 부분", K.MATCH, 24).move_to([-4.3, 0.75, 0])
        lw = K.label("성냥의 나무 부분", "#8A5A2B", 24).move_to([-0.9, 0.75, 0])
        note = text_card(["철판 가운데로부터", f"{o('같은 거리')}에 놓고", "철판 가운데를 가열해요"], w=4.8, size=28).move_to([4.2, -0.4, 0])
        self.say(f"성냥의 머리 부분과 나무 부분을 {o('같은 거리')}에 놓고 가열해요",
                 "철판 위에 성냥의 머리 부분과 나무 부분을 가운데로부터 같은 거리에 놓고, 철판 가운데를 알코올램프로 가열해요.")
        self.play(FadeIn(base), FadeIn(rg), FadeIn(lh), FadeIn(lw), FadeIn(note), run_time=0.8)
        self.play(Transform(rg, rig(0.6, "raw", "raw")), run_time=0.8)
        self.settle()
        self.say(f"{r_('성냥의 머리 부분')}에 먼저 불이 붙어요",
                 "불을 직접 붙이지 않았는데도, 성냥의 머리 부분에 먼저 불이 붙어요.")
        self.play(Transform(rg, rig(0.9, "fire", "dark")), run_time=1.0)
        self.settle()
        self.say("더 오래 가열하면 나무 부분에도 불이 붙어요", "더 오래 가열하면 나무 부분에도 불이 붙어요.")
        self.play(Transform(rg, rig(1.0, "burnt", "fire")), run_time=1.0)
        self.settle()
        why = text_card([f"머리 부분의 {r_('발화점')}이", f"나무 부분보다 {o('낮아요')}", "발화점은 물질에 따라 달라요"], w=4.8, size=28).move_to([4.2, -0.4, 0])
        self.say(f"머리 부분의 {r_('발화점')}이 더 {o('낮기')} 때문이에요",
                 "머리 부분에 먼저 불이 붙은 까닭은 머리 부분의 발화점이 나무 부분보다 낮기 때문이에요. 발화점은 물질에 따라 달라요.")
        self.play(FadeOut(note), FadeIn(why, shift=LEFT * 0.2), run_time=0.6)
        self.settle()
        t = text_card([f"물질이 타려면 온도가 {r_('발화점 이상')}이 되어야 해요"], w=11.0, size=30).move_to([0, 1.25, 0])
        self.say(f"물질이 타려면 온도가 {r_('발화점 이상')}이 되어야 해요",
                 "물질이 타려면 온도가 발화점 이상이 되어야 해요.")
        self.play(FadeOut(VGroup(lh, lw)), FadeIn(t), run_time=0.6)
        self.settle()
        self.repeat("발화점")

    # ── 4. 연소의 조건 ──
    def w_cond(self):
        self.word_intro(4, "연소의 조건", ["탈 물질, 산소,", "발화점 이상의 온도"],
                        "네 번째 낱말은 연소의 조건이에요. 연소의 조건.",
                        "물질이 연소하려면 탈 물질과 산소, 발화점 이상의 온도가 필요해요. 이것을 연소의 조건이라고 해요.",
                        sub_mean=f"탈 물질 · {bl('산소')} · {r_('발화점 이상의 온도')}")
        y0 = -2.05
        names = ["탈 물질", "산소(공기)", "발화점 이상의 온도"]

        def chips(on):
            return VGroup(*[K.cond_chip(n, on[i], w=4.4, size=30) for i, n in enumerate(names)]).arrange(DOWN, buff=0.3).move_to([3.6, -0.2, 0])

        def scene_(on):
            gq = VGroup()
            if on[0]:
                gq.add(K.campfire(on[1] and on[2], 1.15).shift([-3.2, y0, 0]))
            else:
                gq.add(T("(탈 물질 없음)", 30, SOFT).move_to([-3.2, y0 + 0.5, 0]))
            if on[0] and not on[1]:
                gq.add(K.cover(3.0, 3.1, -3.2).shift(UP * y0))
                gq.add(K.label("통으로 덮어 공기를 막았어요", INK, 24).move_to([-3.2, y0 + 3.5, 0]))
            if on[0] and on[1] and not on[2]:
                gq.add(K.label("온도가 발화점보다 낮아요", INK, 24).move_to([-3.2, y0 + 2.5, 0]))
            if on[0] and not (on[1] and on[2]):
                gq.add(K.smoke_curl(0.8).move_to([-3.2, y0 + 1.1, 0]))
            return gq
        ground = K.table_top(6.0, y0).move_to([-3.2, y0 - 0.16, 0])
        on = [True, True, True]
        sc, ch = scene_(on), chips(on)
        self.say(f"세 가지 조건이 {g('모두')} 있으면 연소가 일어나요",
                 "탈 물질, 산소, 발화점 이상의 온도가 모두 있으면 연소가 일어나요.")
        self.play(FadeIn(ground), FadeIn(sc), FadeIn(ch, lag_ratio=0.2), run_time=1.0)
        self.settle()
        for k, (sub, narr) in enumerate([
                (f"산소를 막으면 → {r_('꺼져요')}", "통으로 덮어 공기를 막으면 불이 꺼져요."),
                (f"온도가 발화점보다 낮으면 → {r_('꺼져요')}", "온도가 발화점보다 낮아지면 불이 꺼져요."),
                (f"탈 물질이 없으면 → {r_('타지 않아요')}", "탈 물질이 없으면 연소가 일어나지 않아요.")]):
            idx = [1, 2, 0][k]
            on2 = [True, True, True]
            on2[idx] = False
            self.say(sub, narr)
            self.play(Transform(sc, scene_(on2)), Transform(ch, chips(on2)), run_time=0.9)
            self.settle()
        self.say(f"조건이 {r_('하나라도')} 없으면 연소가 일어나지 않아요",
                 "조건이 하나라도 없으면 연소는 일어나지 않아요. 로켓을 발사할 때도 연소의 조건을 모두 만족해야 해요.")
        self.play(Transform(sc, scene_(on)), Transform(ch, chips(on)), run_time=0.9)
        self.play(Circumscribe(ch, color=ORANGE), run_time=1.0)
        self.settle()
        self.repeat("연소의 조건")

    # ── 5. 푸른색 염화 코발트 종이 ──
    def w_cobalt(self):
        self.word_intro(5, "푸른색 염화 코발트 종이", ["물에 닿으면 붉은색으로", "변하는 종이"],
                        "다섯 번째 낱말은 푸른색 염화 코발트 종이예요. 푸른색 염화 코발트 종이.",
                        "푸른색 염화 코발트 종이는 물에 닿으면 붉은색으로 변해요. 그래서 물이 있는지 확인할 때 써요.",
                        sub_mean=f"물에 닿으면 {pk('붉은색')}으로 변해요")
        p = K.cobalt_paper(0.0, w=0.8, h=1.6, drop=True).move_to([-4.6, -0.2, 0])
        p2 = K.cobalt_paper(1.0, w=0.8, h=1.6).move_to(p[0])
        lab = K.label("물 한 방울", "#4A88B8", 24).move_to([-4.6, 1.3, 0])
        self.say(f"물 한 방울을 묻히면 {pk('붉은색')}으로 변해요",
                 "푸른색 염화 코발트 종이에 물을 한 방울 묻히면 붉은색으로 변해요.")
        self.play(FadeIn(p), FadeIn(lab), run_time=0.6)
        self.play(Transform(p, p2), run_time=0.9)
        self.settle()
        y0 = -2.15
        base = K.table_top(4.4, y0).move_to([0.6, y0 - 0.16, 0])
        cd = K.candle(1.2, True, w=0.4, fs=1.0).shift([0.6, y0, 0])
        cv = K.cover(2.6, 3.2, 0.6).shift(UP * y0)
        pp = K.cobalt_paper(0.0, w=0.36, h=0.9).move_to([-0.35, y0 + 2.3, 0])
        steps = text_card(["종이를 아크릴 통 안쪽 벽면에", "붙이고 촛불을 덮어요"], w=4.6, size=26).move_to([4.6, -0.2, 0])
        self.say("종이를 아크릴 통 안쪽에 붙이고 촛불을 덮어요",
                 "핀셋으로 종이를 집어 아크릴 통 안쪽 벽면에 붙이고, 양초에 불을 붙인 다음 아크릴 통으로 덮어요. "
                 "종이는 맨손으로 만지지 않아요.")
        self.play(FadeIn(base), FadeIn(cd), FadeIn(VGroup(cv, pp), shift=DOWN * 0.3), FadeIn(steps), run_time=0.9)
        self.settle()
        sm = K.smoke_curl(0.6).move_to([0.6, cd.wick_top[1] + y0 + 0.4, 0])
        pp2 = K.cobalt_paper(1.0, w=0.36, h=0.9).move_to(pp)
        res = text_card([f"푸른색 → {pk('붉은색')}", f"⇒ {bl('물')}이 생겼어요"], w=4.6, size=30).move_to([4.6, -0.2, 0])
        self.say(f"촛불이 꺼진 뒤 종이가 {pk('붉은색')}으로 — {bl('물')}이 생겼어요",
                 "촛불이 꺼진 뒤 푸른색 염화 코발트 종이가 붉은색으로 변했어요. 양초가 연소한 후 물이 생겼어요.")
        self.play(FadeOut(cd.flame), FadeIn(sm), run_time=0.6)
        self.play(Transform(pp, pp2), FadeOut(steps), FadeIn(res), run_time=0.9)
        self.settle()
        self.repeat("푸른색 염화 코발트 종이")

    # ── 6. 석회수 ──
    def w_lime(self):
        self.word_intro(6, "석회수", ["이산화 탄소를 만나면", "뿌옇게 흐려지는 액체"],
                        "여섯 번째 낱말은 석회수예요. 석회수.",
                        "석회수는 무색투명하지만, 이산화 탄소를 만나면 뿌옇게 흐려져요. 그래서 이산화 탄소를 확인할 때 써요.",
                        sub_mean=f"이산화 탄소를 만나면 {o('뿌옇게')} 흐려져요")
        y0 = -2.15
        base = K.table_top(5.6, y0).move_to([-3.0, y0 - 0.16, 0])
        cd = K.candle(1.2, True, w=0.4, fs=1.0).shift([-3.9, y0, 0])
        jar = K.lime_jar(0.0, cap=False, s=1.05).shift([-2.1, y0, 0])
        cv = K.cover(3.4, 3.1, -3.0).shift(UP * y0)
        steps = text_card(["① 뚜껑을 연 석회수 병과 촛불을", "    아크릴 통으로 함께 덮어요", "② 촛불이 꺼지면 뚜껑을 닫고",
                           "    가볍게 흔들어요"], w=6.0, size=26).move_to([3.4, -0.4, 0])
        self.say("석회수 병과 촛불을 함께 덮어요",
                 "실험하기 전 석회수는 무색투명해요. 뚜껑을 연 석회수 병과 촛불을 아크릴 통으로 함께 덮어요.")
        self.play(FadeIn(base), FadeIn(cd), FadeIn(jar), FadeIn(steps), run_time=0.7)
        self.play(FadeIn(cv, shift=DOWN * 0.4), run_time=0.7)
        self.settle()
        sm = K.smoke_curl(0.6).move_to([-3.9, cd.wick_top[1] + y0 + 0.4, 0])
        jar2 = K.lime_jar(0.0, cap=True, s=1.05).shift([-2.1, y0, 0])
        self.say("촛불이 꺼지면 뚜껑을 닫고 흔들어요",
                 "촛불이 꺼지면 아크릴 통을 들어 올려 유리병의 뚜껑을 닫고 가볍게 흔들어요.")
        self.play(FadeOut(cd.flame), FadeIn(sm), run_time=0.6)
        self.play(FadeOut(cv, shift=UP * 0.4), Transform(jar, jar2), run_time=0.7)
        self.play(Rotate(jar, 0.25), run_time=0.25)
        self.play(Rotate(jar, -0.5), run_time=0.3)
        self.play(Rotate(jar, 0.25), run_time=0.25)
        self.settle()
        jar3 = K.lime_jar(1.0, cap=True, s=1.05).shift([-2.1, y0, 0])
        res = text_card(["무색투명 → 뿌옇게 흐려짐", f"⇒ {g('이산화 탄소')}가 생겼어요"], w=6.0, size=30).move_to([3.4, -0.4, 0])
        self.say(f"석회수가 뿌옇게 흐려졌어요 → {g('이산화 탄소')}가 생겼어요",
                 "무색투명했던 석회수가 뿌옇게 흐려졌어요. 양초가 연소한 후 이산화 탄소가 생겼어요. "
                 "석회수가 피부에 닿으면 바로 흐르는 물로 충분히 씻어요.")
        self.play(Transform(jar, jar3), FadeOut(steps), FadeIn(res), run_time=1.0)
        self.settle()
        self.repeat("석회수")

    # ── 7. 연소 생성물 ──
    def w_product(self):
        self.word_intro(7, "연소 생성물", ["물질이 연소한 후에 생기는 물질"],
                        "일곱 번째 낱말은 연소 생성물이에요. 연소 생성물.",
                        "연소 생성물은 물질이 연소한 후에 생기는 물질이에요. 양초가 연소하면 물과 이산화 탄소가 생겨요.",
                        sub_mean=f"연소한 {o('후에')} 생기는 물질")
        y0 = -2.2
        c0 = K.candle(2.0, False, w=0.42).shift([-5.7, y0, 0])
        c1 = K.candle(2.0, True, w=0.42, melt=1.0, fs=1.1).shift([-3.7, y0, 0])
        l0 = K.label("불 붙이기 전", INK, 24).move_to([-5.7, 0.75, 0])
        l1 = K.label("한참 탄 뒤", INK, 24).move_to([-3.7, 0.75, 0])
        tab = K.result_table(["확인한 것", "변화", "생긴 물질"],
                             [["푸른색 염화 코발트 종이", "푸른색 → 붉은색", "물"],
                              ["석회수", "뿌옇게 흐려짐", "이산화 탄소"]], [3.5, 2.5, 1.9], row_h=0.85, size=27)
        tab.move_to([2.4, -0.4, 0])
        self.say(f"양초가 연소하면 {bl('물')}과 {g('이산화 탄소')}가 생겨요",
                 "양초가 연소하면 시간이 지나면서 양초의 양이 줄어들어요. 줄어든 양초는 물과 이산화 탄소로 변해 공기 중으로 나갔어요.")
        self.play(FadeIn(c0), FadeIn(c1), FadeIn(l0), FadeIn(l1), run_time=0.7)
        self.play(FadeIn(tab), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        a = text_card([f"연소 과정에서 연소 전과 {o('다른 물질')}이 생기며", "물질의 성질이 달라져요"], w=10.6, size=30).move_to([0, 0.9, 0])
        b = text_card([f"알코올이 연소해도 {bl('물')}과 {g('이산화 탄소')}가 생겨요"], w=10.6, size=30).move_to([0, -0.55, 0])
        c = text_card([f"산소는 연소를 돕는 기체이고, 연소 생성물이 {r_('아니에요')}"], w=10.6, size=28).move_to([0, -1.95, 0])
        self.say(f"연소 전과 {o('다른 물질')}이 생겨요",
                 "연소 전의 양초와 연소 후 생긴 물과 이산화 탄소는 성질이 달라요. 연소 과정에서 연소 전과 다른 물질이 생기며 물질의 성질이 달라져요.")
        self.play(FadeIn(a), run_time=0.6)
        self.settle()
        self.say(f"알코올도 연소하면 {bl('물')}과 {g('이산화 탄소')}가 생겨요",
                 "알코올이 연소할 때도 푸른색 염화 코발트 종이가 붉은색으로 변하고 석회수가 뿌옇게 흐려져요. "
                 "산소는 연소를 돕는 기체이고, 연소 생성물이 아니에요.")
        self.play(FadeIn(b), run_time=0.5)
        self.play(FadeIn(c), run_time=0.5)
        self.settle()
        self.repeat("연소 생성물")

    # ── 8. 이산화 탄소 ──
    def w_co2(self):
        self.word_intro(8, "이산화 탄소", ["연소할 때 생기는 기체로,", "많아지면 생태계에 피해를 줘요"],
                        "여덟 번째 낱말은 이산화 탄소예요. 이산화 탄소.",
                        "이산화 탄소는 물질이 연소할 때 생기는 기체예요. 대기 중에 이산화 탄소가 많아지면 생태계에 많은 피해를 줘요.",
                        sub_mean=f"많아지면 생태계에 {r_('피해')}를 줘요")
        items = [(K4.car("#D2453B", 1.6), "자동차"), (K4.plane(1.8), "비행기"),
                 (K61.factory(1.0), "화력 발전소"), (K.incinerator(), "쓰레기 소각장"), (K.gas_stove(), "가스레인지")]
        cards = VGroup(*[K.case_card(p, n, " ", w=2.45, h=2.6, size=12, head=28) for p, n in items]).arrange(RIGHT, buff=0.2).move_to([0, -0.3, 0])
        self.say(f"생활 곳곳의 {o('연소')}에서 이산화 탄소가 생겨요",
                 "자동차와 비행기는 연료를 연소시켜 움직이고, 화력 발전소는 연료를 태워 전기를 만들어요. "
                 "쓰레기 소각장과 가스레인지에서도 연소가 일어나 이산화 탄소가 생겨요.")
        self.play(FadeIn(cards, lag_ratio=0.15), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        head = text_card([f"대기 중 {g('이산화 탄소')}가 많아지면 → {r_('기후변화')}, 일부는 바다에 녹아 {r_('바다 산성화')}"],
                         w=11.6, size=24).move_to([0, 1.55, 0])
        cs = [(K.gujeong(True), "말라 죽는 구상나무", "기후변화로 나무가\n하얗게 변하며\n집단으로 말라 죽어요"),
              (K61.coral_reef(True), "하얗게 변한 산호초", "바닷물 온도가 오르고\n산성화되어\n하얗게 변해요"),
              (K.shell_pair(), "약해지는 조개껍데기", "바다가 산성화되어\n껍데기가 얇아지거나\n쉽게 깨져요"),
              (K.polar_ice(), "줄어드는 동식물", "적응하지 못한\n동식물이 줄거나\n멸종해요")]
        dc = VGroup(*[K.case_card(p, t, b, w=3.05, h=3.6, size=21, head=24) for p, t, b in cs]).arrange(RIGHT, buff=0.18).move_to([0, -0.75, 0])
        self.say(f"{r_('기후변화')}와 {r_('바다 산성화')}로 생태계가 피해를 입어요",
                 "연소로 생긴 이산화 탄소가 대기 중에 많아지면 기후변화에 영향을 주고, 그 일부가 바다에 녹아 바다를 산성화하기도 해요. "
                 "구상나무가 말라 죽고, 산호초가 하얗게 변하고, 조개껍데기가 약해지고, 적응하지 못한 동식물이 줄어들어요.")
        self.play(FadeIn(head), FadeIn(dc, lag_ratio=0.25), run_time=1.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        t = text_card([f"생태계 피해를 줄이려면", f"이산화 탄소의 배출량을 {o('줄여요')}"], w=8.4, size=32).move_to([0, 0.4, 0])
        t2 = text_card(["대중교통 이용하기 · 다회용 컵 쓰기 · 전기 아껴 쓰기"], w=10.4, size=26).move_to([0, -1.4, 0])
        self.say(f"이산화 탄소의 배출량을 {o('줄여요')}",
                 "생태계 피해를 줄이려면 이산화 탄소의 배출량을 줄여야 해요. 대중교통을 이용하고, 다회용 컵을 쓰고, 전기를 아껴 쓰는 것처럼 꾸준히 실천해요.")
        self.play(FadeIn(t), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("이산화 탄소")


class w6u22(W6U22):
    pass
