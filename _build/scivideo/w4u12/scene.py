"""「과학 낱말 사전」 4학년 1학기 2단원 — 물의 상태 변화 (낱말 7개: 얼음·물·수증기, 물의 상태 변화, 부피, 증발, 끓음, 응결, 적정 기술)

바탕: grade4/science/sem1/u2-1 ~ u2-6.html (원본 grade4/science/_build_tb/src/u2-*.html)
  얼음·물·수증기(u2-1 '고체인 얼음, 액체인 물, 기체인 수증기의 세 가지 상태', 형성 평가 '기체 상태로 변하면 눈에 보이지 않는다'),
  물의 상태 변화(u2-1 '물은 얼음으로, 얼음은 물로 … 물은 수증기로, 수증기는 물로 … 이런 현상을 물의 상태 변화', 예: 막대 얼음과자·
    얼음 틀·물휴지·제습기, 생각 바로잡기 하얀 김),
  부피(u2-2 '부피: 물질이 차지하는 공간의 크기', 한눈에 쏙 '물이 얼어 얼음으로 상태가 변하면 부피는 늘어나고, 무게는 변하지 않습니다',
    정리 표, 예: 얼음 틀·수도 계량기·튜브형 얼음과자, 생각이 쑥 주스 유리병),
  증발(u2-3 '물의 표면에서 액체인 물이 기체인 수증기로 상태가 변하는 현상을 증발', 예: 빨래·감·오징어 말리기),
  끓음(u2-3 '물의 표면과 물속에서 물이 수증기로 상태가 변하는 현상을 끓음', 증발과 끓음 비교 카드 7장, 한눈에 쏙 공통점),
  응결(u2-4 '기체인 수증기가 액체인 물로 상태가 변하는 현상을 응결', 예: 차가운 캔·안경·욕실 거울·이슬·유리창, 하얀 김),
  적정 기술(u2-6 더 알아보기 '많은 돈이 들지 않고 누구나 쉽게 쓸 수 있게, 그 지역에 맞게 만든 기술을 적정 기술',
    u2-5 와카워터(응결)·솔라볼(증발 → 응결)).
실제 그림: photos/w4u12/ (WANT.md)
미리보기: MEDIA=media_p/w4u12 ./render.sh w4u12 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u12
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, PI, RIGHT, UP, Create, CurvedArrow, FadeIn, FadeOut, GrowArrow, Indicate, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u12 as K
import kit_s4u13 as K3
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "ice": (736, 480), "water": (768, 700), "melt": (1312, 784),
    "tray_bump": (1000, 440),
    "towel": (736, 480),
    "bubble": (960, 600),
    "drops": (1100, 560),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W4U12(WordScene):
    GRADE, SEM = 4, 1
    UNIT = 2
    EP_TITLE = "물의 상태 변화"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["얼음 · 물 · 수증기", "물의 상태 변화", "부피", "증발", "끓음", "응결", "적정 기술"],
                   "오늘은 물의 상태 변화 단원의 낱말 일곱 개를 배워요. 얼음, 물, 수증기, 물의 상태 변화, 부피, 증발, 끓음, 응결, 적정 기술이에요.",
                   per_row=4)
        self.w_states()
        self.w_change()
        self.w_volume()
        self.w_evap()
        self.w_boil()
        self.compare()
        self.w_cond()
        self.w_tech()
        self.quiz([
            (["물의 표면에서 물이", "수증기로 상태가 변하는 현상"], "ㅈㅂ", "증발",
             "물의 표면에서 액체인 물이 기체인 수증기로 상태가 변하는 현상은 무엇일까요?", "정답은 증발이에요."),
            (["물의 표면과 물속에서 물이", "수증기로 상태가 변하는 현상"], "ㄲㅇ", "끓음",
             "물의 표면과 물속에서 물이 수증기로 상태가 변하는 현상은 무엇일까요?", "정답은 끓음이에요."),
            (["기체인 수증기가 액체인 물로", "상태가 변하는 현상"], "ㅇㄱ", "응결",
             "기체인 수증기가 액체인 물로 상태가 변하는 현상은 무엇일까요?", "정답은 응결이에요."),
            (["물이 얼어 얼음이 되면", "( ? )는 늘어나고 무게는 그대로"], "ㅂㅍ", "부피",
             "물이 얼어 얼음이 되면 무엇이 늘어날까요?", "정답은 부피예요. 무게는 변하지 않아요."),
        ])
        self.closing(f"물은 {b_('얼음')} · {o('물')} · {g('수증기')}로 상태가 변하고,\n증발 · 끓음 · 응결이 우리 생활 곳곳에 있어요",
                     next_preview="과학 낱말 사전 4학년 · 땅의 변화")
        self.wait(0.5)

    # ── 1. 얼음 · 물 · 수증기 ──
    def w_states(self):
        self.word_intro(1, "얼음 · 물 · 수증기", ["물은 고체인 얼음, 액체인 물,", "기체인 수증기의 세 가지 상태로 있어요"],
                        "첫 번째 낱말은 얼음, 물, 수증기예요. 얼음, 물, 수증기.",
                        "물은 우리 주변에서 고체인 얼음, 액체인 물, 기체인 수증기의 세 가지 상태로 있어요.",
                        sub_mean=f"물은 {o('세 가지 상태')}로 있어요", head_size=52)
        ph = F.photo("w4u12/ice_glass", height=4.5).move_to([0, 0.05, 0])
        self.say("컵 속에 얼음과 물이 함께 있어요", "유리컵 속에 얼음과 물이 함께 있어요.")
        self.play(FadeIn(ph), run_time=0.6)
        a1, t1 = F.callout(ph, P["ice"], "얼음 · 고체", to=(-2.6, 0.9), size=34, color=BLUE)
        a2, t2 = F.callout(ph, P["water"], "물 · 액체", to=(-2.6, -0.8), size=34)
        self.play(GrowArrow(a1), FadeIn(t1), run_time=0.5)
        self.play(GrowArrow(a2), FadeIn(t2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup(*[K.state_card(k, w=3.6, h=3.2, size=38) for k in ("ice", "water", "vapor")])
        cards.arrange(RIGHT, buff=0.5).move_to([0, 0.15, 0])
        self.say(f"수증기는 {o('눈에 보이지 않아요')}",
                 "얼음은 고체, 물은 액체, 수증기는 기체예요. 수증기는 눈에 보이지 않지만 공기 중에 있어요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        self.repeat("얼음, 물, 수증기", "다시 한번 말해 봐요. 얼음, 물, 수증기.")

    # ── 2. 물의 상태 변화 ──
    def w_change(self):
        self.word_intro(2, "물의 상태 변화", ["물은 얼음으로, 얼음은 물로,", "물은 수증기로, 수증기는 물로 변할 수 있어요"],
                        "두 번째 낱말은 물의 상태 변화예요. 물의 상태 변화.",
                        "물은 얼음으로, 얼음은 물로 변할 수 있어요. 또 물은 수증기로, 수증기는 물로 변할 수 있어요. 이런 현상을 물의 상태 변화라고 해요.",
                        sub_mean=f"이런 현상을 {o('물의 상태 변화')}라고 해요", head_size=52)
        c = [K.state_card(k, w=3.0, h=2.5, size=34) for k in ("ice", "water", "vapor")]
        c[0].move_to([-4.6, 0.2, 0])
        c[1].move_to([0, 0.2, 0])
        c[2].move_to([4.6, 0.2, 0])
        self.play(FadeIn(VGroup(*c), lag_ratio=0.15), run_time=0.8)
        top1 = F.arrow([-2.9, 1.0, 0], [-1.7, 1.0, 0], color=BLUE)
        bot1 = F.arrow([-1.7, -0.6, 0], [-2.9, -0.6, 0], color=ORANGE)
        top2 = F.arrow([1.7, 1.0, 0], [2.9, 1.0, 0], color=ORANGE)
        bot2 = F.arrow([2.9, -0.6, 0], [1.7, -0.6, 0], color=BLUE)
        ex = [("얼음 → 물", "막대 얼음과자가 녹아요", bot1, (-2.3, -1.55)),
              ("물 → 얼음", "얼음 틀에 물을 담아 얼려요", top1, (-2.3, 1.95)),
              ("물 → 수증기", "물휴지가 말라요", top2, (2.3, 1.95)),
              ("수증기 → 물", "제습기 통에 물이 모여요", bot2, (2.3, -1.55))]
        nar = ["막대 얼음과자가 녹아요. 얼음이 물로 변했어요.",
               "얼음 틀에 물을 담아 얼려요. 물이 얼음으로 변했어요.",
               "뚜껑을 열어 놓으면 물휴지가 말라요. 물이 수증기로 변했어요.",
               "제습기를 켜 두면 통에 물이 모여요. 공기 중의 수증기가 물로 변했어요."]
        for (lab, txt, ar, pos), n in zip(ex, nar):
            t = M(txt, 28).move_to([pos[0], pos[1], 0])
            self.say(f"{o(lab)} — {txt}", n)
            self.play(GrowArrow(ar), FadeIn(t), run_time=0.6)
        self.settle()
        self.say(f"주전자의 하얀 김은 {b_('작은 물방울')}이에요",
                 "주전자에서 나오는 하얀 김은 수증기가 아니에요. 수증기가 식어서 생긴 작은 물방울이에요.")
        self.settle()
        self.repeat("물의 상태 변화")

    # ── 3. 부피 ──
    def w_volume(self):
        self.word_intro(3, "부피", ["물질이 차지하는 공간의 크기"],
                        "세 번째 낱말은 부피예요. 부피.", "부피는 물질이 차지하는 공간의 크기예요.")
        ph = F.photo("w4u12/ice_tray", height=4.5).move_to([0, 0.05, 0])
        self.say(f"얼음이 틀 위로 {o('볼록하게')} 올라왔어요",
                 "얼음 틀에 물을 넣어 얼리면 얼음이 틀 위로 올라와요. 물이 얼면서 부피가 늘어났기 때문이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["tray_bump"], "틀 위로 올라온 얼음", to=(2.2, 1.0), size=34)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        tb = VGroup()
        rows = [["", "부피", "무게"],
                ["물이 얼 때", o("늘어나요"), "변하지 않아요"],
                ["얼음이 녹을 때", b_("줄어들어요"), "변하지 않아요"]]
        ws = [3.6, 3.6, 3.6]
        for i, r in enumerate(rows):
            x = -sum(ws) / 2
            for j, cell in enumerate(r):
                from manim import Rectangle
                box = Rectangle(width=ws[j], height=0.95, fill_color=PAPER if i else "#D7ECEA", fill_opacity=1,
                                stroke_color=SOFT, stroke_width=3).move_to([x + ws[j] / 2, 1.35 - i * 0.95, 0])
                tb.add(box, M(cell, 34).move_to(box))
                x += ws[j]
        self.say(f"부피는 변하지만 {o('무게는 변하지 않아요')}",
                 "물이 얼 때 부피는 늘어나고, 얼음이 녹을 때 부피는 줄어들어요. 하지만 무게는 변하지 않아요.")
        self.play(FadeIn(tb, lag_ratio=0.03), run_time=0.9)
        self.settle()
        nt = text_card([f"주스가 가득 든 유리병을 얼리면 {r_('깨질 수 있어요')}"], size=34).move_to([0, -1.85, 0])
        self.say("유리병이 깨질 수 있어요", "그래서 주스가 가득 담긴 유리병을 냉동실에 넣어 두면 안 돼요. 주스가 얼면서 부피가 늘어나 유리병이 깨질 수 있어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("부피")

    # ── 4. 증발 ──
    def w_evap(self):
        self.word_intro(4, "증발", ["물의 표면에서 액체인 물이", "기체인 수증기로 상태가 변하는 현상"],
                        "네 번째 낱말은 증발이에요. 증발.",
                        "물의 표면에서 액체인 물이 기체인 수증기로 상태가 변하는 현상을 증발이라고 해요.",
                        sub_mean=f"{o('물의 표면')}에서 물이 수증기로 변해요")
        ph = F.photo("w4u12/laundry", height=4.5).move_to([0, 0.05, 0])
        self.say("젖은 빨래를 널어 말려요", "젖은 빨래를 널어 두면 말라요. 빨래의 물이 증발해서 수증기가 되어 공기 중으로 날아갔어요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["towel"], "물이 증발해요", to=(2.8, 1.2), size=34)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        ex = VGroup(*[F.name_tag(w, 34, INK, stroke=self.accent) for w in ["빨래 말리기", "감 말리기", "오징어 말리기"]])
        ex.arrange(RIGHT, buff=0.35).move_to([0, 0.3, 0])
        self.play(FadeOut(ph), FadeOut(a), FadeOut(t), run_time=0.4)
        self.say(f"증발을 이용해요", "빨래 말리기, 감 말리기, 오징어 말리기는 모두 증발을 이용해요.")
        self.play(FadeIn(ex, lag_ratio=0.15), run_time=0.8)
        self.settle()
        self.repeat("증발")

    # ── 5. 끓음 ──
    def w_boil(self):
        self.word_intro(5, "끓음", ["물의 표면과 물속에서", "물이 수증기로 상태가 변하는 현상"],
                        "다섯 번째 낱말은 끓음이에요. 끓음.",
                        "물의 표면과 물속에서 물이 수증기로 상태가 변하는 현상을 끓음이라고 해요.",
                        sub_mean=f"{o('표면과 물속')}에서 물이 수증기로 변해요")
        ph = F.photo("w4u12/boiling", height=4.5).move_to([0, 0.05, 0])
        self.say(f"물속에서 {o('기포')}가 생겨 올라와 터져요",
                 "물을 가열하면 처음에는 물의 표면에서 증발하다가, 차츰 물속에서 기포가 생겨요. 크고 작은 기포가 올라와 터지고 표면이 울퉁불퉁해요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["bubble"], "기포", to=(2.6, 0.8), size=36)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        self.say("기포는 물속에서 물이 수증기로 변한 것", "기포는 물속에서 물이 수증기로 변한 것이에요. 5분만 끓여도 물의 높이가 낮아져요.")
        self.settle()
        self.repeat("끓음")

    # ── 증발과 끓음 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        c1 = text_card([o("증발"), "물의 표면에서만", "물의 양이 매우 천천히 줄어요"], size=34, w=5.6)
        c2 = text_card([o("끓음"), "물의 표면과 물속에서", "물의 양이 빠르게 줄어요", "물속에서 기포가 생겨요"], size=34, w=5.6)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6, aligned_edge=UP).move_to([0, 0.75, 0])
        self.say("증발과 끓음은 무엇이 다를까요?",
                 "증발은 물의 표면에서만 일어나고, 물의 양이 매우 천천히 줄어요. 끓음은 물의 표면과 물속에서 일어나고, 물의 양이 빠르게 줄어요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.8)
        self.settle()
        com = text_card([f"공통점: 물이 {g('수증기')}로 변하고, 물의 양이 줄어들어요"], size=34, stroke=GREEN).move_to([0, -1.85, 0])
        self.say(f"공통점: 물이 {g('수증기')}로 상태가 변해요",
                 "증발과 끓음은 물이 수증기로 상태가 변하는 공통점이 있어요. 둘 다 물의 양이 줄어들어요.")
        self.play(FadeIn(com, shift=UP * 0.2), run_time=0.6)
        self.settle()
        clear_stage(self)

    # ── 6. 응결 ──
    def w_cond(self):
        self.word_intro(6, "응결", ["기체인 수증기가 액체인 물로", "상태가 변하는 현상"],
                        "여섯 번째 낱말은 응결이에요. 응결.",
                        "기체인 수증기가 액체인 물로 상태가 변하는 현상을 응결이라고 해요.",
                        sub_mean=f"{g('수증기')}가 {o('물')}로 변해요")
        ph = F.photo("w4u12/cold_can", height=4.5).move_to([0, 0.05, 0])
        self.say("차가운 캔 표면에 물방울이 맺혀요",
                 "차가운 캔 표면에 물방울이 맺혀요. 공기 중에 있던 수증기가 차가운 캔에 닿아 물로 변한 것이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["drops"], "맺힌 물방울", to=(2.7, 1.0), size=34, color=BLUE)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        self.say(f"캔 속 물이 새어 나온 것이 {r_('아니에요')}", "캔 속의 음료가 새어 나온 것이 아니에요. 공기 중의 수증기가 응결한 것이에요.")
        self.settle()
        clear_stage(self, keep=(self.head,))
        ex = VGroup(*[F.name_tag(w, 32, INK, stroke=BLUE) for w in
                      ["안경알이 뿌옇게 흐려져요", "욕실 거울에 물방울", "풀잎에 이슬", "냄비 뚜껑 안쪽에 물방울"]])
        ex[:2].arrange(RIGHT, buff=0.35)
        ex[2:].arrange(RIGHT, buff=0.35)
        VGroup(ex[:2], ex[2:]).arrange(DOWN, buff=0.35).move_to([0, 0.6, 0])
        self.say("우리 주변의 응결", "추운 날 따뜻한 곳에 들어가면 안경알이 뿌옇게 흐려져요. 욕실 거울의 물방울, 풀잎의 이슬, 냄비 뚜껑 안쪽의 물방울도 응결이에요.")
        self.play(FadeIn(ex, lag_ratio=0.15), run_time=1.0)
        nt = text_card(["국을 끓일 때 보이는 하얀 김은", f"수증기가 응결한 {b_('작은 물방울')}이에요"], size=32).move_to([0, -1.55, 0])
        self.say(f"하얀 김은 {b_('작은 물방울')}", "냄비에서 국을 끓일 때 보이는 하얀 김도 수증기가 응결해 생긴 작은 물방울이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("응결")

    # ── 7. 적정 기술 ──
    def w_tech(self):
        self.word_intro(7, "적정 기술", ["많은 돈이 들지 않고 누구나 쉽게 쓸 수 있게,", "그 지역에 맞게 만든 기술"],
                        "마지막 일곱 번째 낱말은 적정 기술이에요. 적정 기술.",
                        "많은 돈이 들지 않고 누구나 쉽게 쓸 수 있게, 그 지역에 맞게 만든 기술을 적정 기술이라고 해요.",
                        sub_mean=f"그 지역에 맞게 만든 {o('적정 기술')}")
        c1 = text_card([o("와카워터"), "밤에 공기 중의 수증기가", "그물망에 맺혀요", g("응결")], size=34, w=5.6)
        c2 = text_card([o("솔라볼"), "오염된 물 → 수증기", "→ 깨끗한 물", g("증발 → 응결")], size=34, w=5.6)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6, aligned_edge=UP).move_to([0, 0.35, 0])
        self.say("물 부족을 해결하는 장치", "물이 부족한 지역에서는 물의 상태 변화를 이용해 물을 얻어요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.8)
        self.say(f"와카워터는 {g('응결')}을 이용해요",
                 "와카워터는 낮과 밤의 기온 차이가 큰 곳에 세워, 밤에 공기 중의 수증기가 그물망에 맺히게 해서 물을 얻어요. 응결을 이용해요.")
        self.play(Indicate(c1, color=GREEN, scale_factor=1.03), run_time=0.8)
        self.say(f"솔라볼은 {g('증발')}시킨 뒤 다시 {g('응결')}",
                 "솔라볼은 오염된 물을 햇볕으로 증발시킨 뒤, 수증기를 다시 응결시켜 깨끗한 물을 얻어요.")
        self.play(Indicate(c2, color=GREEN, scale_factor=1.03), run_time=0.8)
        self.settle()
        self.repeat("적정 기술")


class w4u12(W4U12):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
