"""「과학 낱말 사전」 4학년 1학기 4단원 — 다양한 생물과 우리 생활 (낱말 7개: 균류, 균사, 포자, 원생생물, 세균,
이로운 영향 · 해로운 영향, 생명 과학)

바탕: grade4/science/sem1/u4-1 ~ u4-7.html (원본 grade4/science/_build_tb/src/u4-*.html)
  균류(u4-1 '버섯과 곰팡이 같은 생물을 균류라고 해요', '균류는 스스로 양분을 만들지 못해 죽은 생물이나 다른 생물에서 양분을 얻어요',
    '균류는 따뜻하고 습한 곳에서 잘 자라요'),
  균사(u4-1 한눈에 쏙 '균류는 실처럼 가늘고 긴 균사로 이루어져 있습니다', 40배로 본 버섯의 균사 '실처럼 가늘고 긴 가닥이 거미줄처럼 엉켜'),
  포자(u4-1 '버섯과 곰팡이는 꽃이나 열매를 만들지 않고 포자로 번식해요', '번식은 생물이 자손을 늘리는 것', 곰팡이 '가닥 끝에 둥근 알갱이(포자가 든 주머니)'),
  원생생물(u4-2 '해캄과 짚신벌레는 동물, 식물, 균류와 다른 생물이에요. 이런 생물을 원생생물', '생김새가 동물이나 식물보다 단순',
    '주로 논, 연못 … 하천 … 미역, 다시마처럼 바다에 사는 원생생물도', '해캄은 초록색이지만 식물이 아니라 원생생물'),
  세균(u4-3 '세균은 균류나 원생생물보다 크기가 작아서 맨눈으로 관찰하기 어려워요', 공·막대·나선 모양, '살기 적당한 조건이 되면 많은 수로 빠르게 번식',
    도입 손 씻기),
  이로운 영향 · 해로운 영향(u4-4 한눈에 쏙 '된장, 김치와 같은 음식을 만드는 데 이용되는 등의 이로운 영향과 다른 생물에게 질병을 일으키는 등의 해로운 영향',
    장면 카드: 김치 익히기·죽은 나무 분해 / 적조·충치·빵이 상함, u4-5 '메주, 치즈, 된장을 만들 수 없어요'·'세균이 사라지면 요구르트를 만들 수 없다'),
  생명 과학(u4-6 '다양한 생물을 연구해 우리 생활의 여러 가지 문제를 해결하는 데 도움을 주는 과학 분야', 약·생물 연료·하수 처리장·생물 농약).
실제 그림: photos/w4u14/ (WANT.md), 다시 씀 photos/w3u24/handwash
미리보기: MEDIA=media_p/w4u14 ./render.sh w4u14 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u14
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, PI, RIGHT, UP, Create, FadeIn, FadeOut, GrowArrow, Indicate, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u14 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "mush": (780, 300), "log": (300, 560),
    "mold": (760, 400), "dish": (300, 300),
    "alga": (960, 540),
    "kimchi": (450, 600), "cheese": (1300, 600),
    "red": (700, 600),
    "hands": (960, 560),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W4U14(WordScene):
    GRADE, SEM = 4, 1
    UNIT = 4
    EP_TITLE = "다양한 생물과 우리 생활"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["균류", "균사", "포자", "원생생물", "세균", "이로운 영향 · 해로운 영향", "생명 과학"],
                   "오늘은 다양한 생물과 우리 생활 단원의 낱말 일곱 개를 배워요. 균류, 균사, 포자, 원생생물, 세균, "
                   "이로운 영향과 해로운 영향, 생명 과학이에요.", per_row=4)
        self.w_fungi()
        self.w_hyphae()
        self.w_spore()
        self.w_protist()
        self.w_bacteria()
        self.compare()
        self.w_effect()
        self.w_bio()
        self.quiz([
            (["버섯과 곰팡이 같은 생물"], "ㄱㄹ", "균류",
             "버섯과 곰팡이 같은 생물을 무엇이라고 할까요?", "정답은 균류예요."),
            (["균류를 이루는", "실처럼 가늘고 긴 것"], "ㄱㅅ", "균사",
             "균류를 이루는 실처럼 가늘고 긴 것은 무엇일까요?", "정답은 균사예요."),
            (["해캄과 짚신벌레처럼", "동물, 식물, 균류와 다른 생물"], "ㅇㅅㅅㅁ", "원생생물",
             "해캄과 짚신벌레처럼 동물, 식물, 균류와 다른 생물은 무엇일까요?", "정답은 원생생물이에요."),
            (["다양한 생물을 연구해 생활의", "여러 가지 문제를 해결하는 과학 분야"], "ㅅㅁ ㄱㅎ", "생명 과학",
             "다양한 생물을 연구해 우리 생활의 여러 가지 문제를 해결하는 데 도움을 주는 과학 분야는 무엇일까요?",
             "정답은 생명 과학이에요."),
        ])
        self.closing(f"{o('균류')} · {g('원생생물')} · {b_('세균')}은\n우리 생활에 이로운 영향과 해로운 영향을 모두 줘요",
                     next_preview="과학 낱말 사전 4학년 · 2학기")
        self.wait(0.5)

    # ── 1. 균류 ──
    def w_fungi(self):
        self.word_intro(1, "균류", ["버섯과 곰팡이 같은 생물"],
                        "첫 번째 낱말은 균류예요. 균류.", "버섯과 곰팡이 같은 생물을 균류라고 해요.")
        ph = F.photo("w4u14/mushrooms", height=4.5).move_to([0, 0.05, 0])
        self.say("죽은 나무에 버섯이 자랐어요", "숲속 죽은 나무에 버섯이 자랐어요. 버섯은 균류예요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["mush"], "버섯", to=(2.6, 1.1), size=36)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        self.say(f"스스로 양분을 만들지 못해요",
                 "균류는 스스로 양분을 만들지 못해, 죽은 생물이나 다른 생물에서 양분을 얻어요.")
        self.settle()
        self.say(f"{o('따뜻하고 습한 곳')}에서 잘 자라요", "균류는 따뜻하고 습한 곳에서 잘 자라요.")
        self.settle()
        self.repeat("균류")

    # ── 2. 균사 ──
    def w_hyphae(self):
        self.word_intro(2, "균사", ["균류는 실처럼 가늘고 긴", "균사로 이루어져 있어요"],
                        "두 번째 낱말은 균사예요. 균사.", "균류는 실처럼 가늘고 긴 균사로 이루어져 있어요.",
                        sub_mean=f"실처럼 가늘고 긴 {o('균사')}")
        v = K.hyphae_view(r=1.7).move_to([-3.0, 0.35, 0])
        cap = T("버섯의 균사 (실체 현미경 40배)", 30).next_to(v, DOWN, buff=0.25)
        self.say("실체 현미경으로 버섯을 봐요",
                 "실체 현미경으로 버섯 겉면을 40배로 보면, 실처럼 가늘고 긴 가닥이 거미줄처럼 엉켜 있어요. 이것이 균사예요.")
        self.play(FadeIn(v), FadeIn(cap), run_time=0.7)
        self.settle()
        nt = text_card(["나무 속에 뿌리처럼 퍼진", "하얀 실 같은 것도", f"버섯의 {o('균사')}예요"], size=32, w=5.4).move_to([3.4, 0.35, 0])
        self.say("나무 속에 퍼진 하얀 실도 균사",
                 "나무 속을 잘라 보면, 나무 속에 뿌리처럼 퍼진 하얀 실 같은 것이 보여요. 이것도 버섯의 균사예요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("균사")

    # ── 3. 포자 ──
    def w_spore(self):
        self.word_intro(3, "포자", ["버섯과 곰팡이는 꽃이나 열매를 만들지 않고", "포자로 번식해요"],
                        "세 번째 낱말은 포자예요. 포자.",
                        "버섯과 곰팡이는 꽃이나 열매를 만들지 않고 포자로 번식해요. 번식은 생물이 자손을 늘리는 것이에요.",
                        sub_mean=f"버섯과 곰팡이는 {o('포자')}로 번식해요")
        ph = F.photo("w4u14/moldy_bread", width=6.4).move_to([-3.2, 0.3, 0])
        self.say("빵에 곰팡이가 피었어요", "따뜻하고 습기가 있는 곳에 빵을 오래 놓아두면 곰팡이가 생겨요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["mold"], "곰팡이", to=(1.3, 1.25), size=34)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.5)
        self.settle()
        v = K.mold_view(r=1.7).move_to([3.6, 0.45, 0])
        cap = T("곰팡이 (실체 현미경 40배)", 30).next_to(v, DOWN, buff=0.25)
        self.say(f"가닥 끝의 둥근 알갱이에 {o('포자')}가 들어 있어요",
                 "곰팡이를 실체 현미경으로 보면, 가늘고 긴 가닥 끝에 둥근 알갱이가 많이 달려 있어요. 포자가 든 주머니예요.")
        self.play(FadeIn(v), FadeIn(cap), run_time=0.7)
        self.settle()
        self.say("곰팡이는 맨손으로 만지지 않아요",
                 "곰팡이는 맨손으로 만지거나 코에 갖다 대지 않아요. 관찰이 끝나면 손을 깨끗이 씻어요.")
        self.settle()
        self.repeat("포자")

    # ── 4. 원생생물 ──
    def w_protist(self):
        self.word_intro(4, "원생생물", ["해캄과 짚신벌레처럼", "동물, 식물, 균류와 다른 생물"],
                        "네 번째 낱말은 원생생물이에요. 원생생물.",
                        "해캄과 짚신벌레는 동물, 식물, 균류와 다른 생물이에요. 이런 생물을 원생생물이라고 해요.",
                        sub_mean=f"동물 · 식물 · 균류와 다른 생물, {o('원생생물')}")
        ph = F.photo("w4u14/spirogyra", width=6.4).move_to([-3.2, 0.3, 0])
        self.say("해캄을 맨눈으로 봐요", "해캄이에요. 맨눈으로 보면 초록색 실처럼 가는 가닥이 엉켜 있어요.")
        self.play(FadeIn(ph), run_time=0.6)
        c1 = F.caption(ph, g("해캄"), size=36)
        self.play(FadeIn(c1), run_time=0.4)
        pm = K.paramecium(s=1.0).scale(1.2).move_to([3.4, 0.6, 0])
        c2 = T("짚신벌레", 36, GREEN).next_to(pm, DOWN, buff=0.45)
        self.say("짚신벌레는 디지털 현미경으로", "짚신벌레는 크기가 작아 디지털 현미경으로 관찰해요. 길쭉한 둥근 모양이고, 바깥쪽에 가는 털이 보여요.")
        self.play(FadeIn(pm), FadeIn(c2), run_time=0.6)
        self.settle()
        self.say(f"생김새가 {o('단순')}하고 눈·코·입, 뿌리·줄기·잎이 없어요",
                 "원생생물은 생김새가 동물이나 식물보다 단순하고, 눈, 코, 입이나 뿌리, 줄기, 잎이 없어요.")
        self.settle()
        self.say("해캄은 식물이 아니고, 짚신벌레는 동물이 아니에요",
                 "해캄은 초록색이지만 식물이 아니라 원생생물이에요. 짚신벌레는 이름에 벌레가 있지만 동물이 아니라 원생생물이에요.")
        self.settle()
        self.say(f"주로 {o('물이 고이거나 흐르는 곳')}에 살아요",
                 "원생생물은 주로 논, 연못과 같이 물이 고인 곳이나 하천과 같이 물이 흐르는 곳에서 살아요. 미역, 다시마처럼 바다에 사는 원생생물도 있어요.")
        self.settle()
        self.repeat("원생생물")

    # ── 5. 세균 ──
    def w_bacteria(self):
        self.word_intro(5, "세균", ["균류나 원생생물보다 크기가 작아서", "맨눈으로 관찰하기 어려워요"],
                        "다섯 번째 낱말은 세균이에요. 세균.",
                        "세균은 균류나 원생생물보다 크기가 작아서 맨눈으로 관찰하기 어려워요.",
                        sub_mean=f"크기가 아주 작아 {o('맨눈으로 보기 어려워요')}")
        shapes = [(K.coccus(n=9, r=0.2), "공 모양"), (K.bacillus(n=3, w=0.95, h=0.3), "막대 모양"),
                  (K.spirillum(n=2, length=1.5, amp=0.15), "나선 모양")]
        grp = VGroup()
        for i, (m, name) in enumerate(shapes):
            m.move_to([(i - 1) * 4.0, 0.75, 0])
            grp.add(VGroup(m, T(name, 36).move_to([(i - 1) * 4.0, -0.55, 0])))
        self.say(f"생김새: {o('공 · 막대 · 나선')} 모양",
                 "세균은 사진이나 동영상 자료로 관찰해요. 공 모양, 막대 모양, 나선 모양 등 생김새가 여러 가지예요.")
        self.play(FadeIn(grp, lag_ratio=0.2), run_time=1.0)
        nt = text_card(["사진은 전자 현미경으로 찍고 색을 입힌 것이라", "원래 세균의 색과 달라요"], size=30).move_to([0, -1.75, 0])
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w3u24/handwash", height=4.5).move_to([0, 0.05, 0])
        self.say(f"살기 적당한 조건이 되면 {r_('빠르게 번식')}해요",
                 "세균은 살기 적당한 조건이 되면 많은 수로 빠르게 번식해요. 손에 있던 세균이 음식과 함께 입으로 들어가면 질병에 걸릴 수 있어서, 음식을 먹기 전에 손을 씻어요.")
        self.play(FadeIn(ph), run_time=0.6)
        self.settle()
        self.repeat("세균")

    # ── 균류 · 원생생물 · 세균 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        cards = VGroup(*[text_card(l, size=32, w=4.1) for l in
                         ([o("균류"), "버섯 · 곰팡이", "균사로 이루어짐", "포자로 번식"],
                          [g("원생생물"), "해캄 · 짚신벌레", "생김새가 단순함", "주로 물에서 삶"],
                          [b_("세균"), "공 · 막대 · 나선 모양", "크기가 가장 작음", "빠르게 번식"])])
        cards.arrange(RIGHT, buff=0.3, aligned_edge=UP).move_to([0, 0.55, 0])
        self.say("균류 · 원생생물 · 세균을 견주어 봐요",
                 "균류, 원생생물, 세균을 견주어 봐요. 버섯과 곰팡이는 균류, 해캄과 짚신벌레는 원생생물이에요. 세균은 균류나 원생생물보다 크기가 작아요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        nt = text_card(["크기: 버섯(균류) ＞ 짚신벌레(원생생물) ＞ 세균"], size=32).move_to([0, -1.75, 0])
        self.say("크기를 견주면", "크기를 견주면 버섯이 가장 크고, 그다음 짚신벌레, 세균이 가장 작아요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self)

    # ── 6. 이로운 영향 · 해로운 영향 ──
    def w_effect(self):
        self.word_intro(6, "이로운 영향 · 해로운 영향", ["다양한 생물은 우리 생활에", "이로운 영향과 해로운 영향을 모두 줘요"],
                        "여섯 번째 낱말은 이로운 영향과 해로운 영향이에요. 이로운 영향, 해로운 영향.",
                        "다양한 생물은 된장, 김치와 같은 음식을 만드는 데 이용되는 등의 이로운 영향과, 다른 생물에게 질병을 일으키는 등의 해로운 영향을 모두 줘요.",
                        sub_mean=f"{g('이로운 영향')}과 {r_('해로운 영향')}을 모두 줘요", head_size=48)
        ph = F.photo("w4u14/ferment", width=6.2).move_to([-3.25, 0.3, 0])
        c1 = F.caption(ph, g("이로운 영향"), size=36)
        self.say(f"{g('이로운 영향')}: 음식을 만들어요",
                 "세균은 김치를 익히고, 요구르트를 만드는 데 이용돼요. 균류는 메주, 된장, 치즈를 만드는 데 이용돼요. 죽은 나무를 분해하기도 해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        ph2 = F.photo("w4u14/red_tide", width=6.2).move_to([3.25, 0.3, 0])
        c2 = F.caption(ph2, r_("해로운 영향"), size=36)
        self.say(f"{r_('해로운 영향')}: 적조 · 충치 · 음식이 상해요",
                 "일부 원생생물의 수가 빠르게 늘어나면 바닷물이 붉게 변하는 적조 현상이 일어나요. 세균은 충치를 일으키고, 곰팡이는 음식을 상하게 해요.")
        self.play(FadeIn(ph2), FadeIn(c2), run_time=0.6)
        self.settle()
        self.say(f"세균이 {r_('모두')} 병을 일으키는 것은 아니에요",
                 "세균이 모두 병을 일으키는 것은 아니에요. 곰팡이와 세균이 없으면 된장이나 요구르트도 만들 수 없어요.")
        self.settle()
        self.repeat("이로운 영향, 해로운 영향", "다시 한번 말해 봐요. 이로운 영향, 해로운 영향.")

    # ── 7. 생명 과학 ──
    def w_bio(self):
        self.word_intro(7, "생명 과학", ["다양한 생물을 연구해 우리 생활의", "여러 가지 문제를 해결하는 데 도움을 주는 과학 분야"],
                        "마지막 일곱 번째 낱말은 생명 과학이에요. 생명 과학.",
                        "생명 과학은 다양한 생물을 연구해 우리 생활의 여러 가지 문제를 해결하는 데 도움을 주는 과학 분야예요.",
                        sub_mean=f"생활의 문제를 해결하는 데 도움을 주는 {o('생명 과학')}")
        ex = [(o("균류"), "곰팡이로", "질병을 치료하는 약"), (o("균류"), "균류로 만든", "생물 농약"),
              (g("원생생물"), "바닷속 원생생물로", "생물 연료"), (b_("세균"), "하수 처리장에서", "오염된 물을 정화")]
        cards = VGroup(*[text_card([f"{x[0]} · {x[1]}", x[2]], size=28, w=5.6) for x in ex])
        VGroup(cards[:2].arrange(RIGHT, buff=0.3), cards[2:].arrange(RIGHT, buff=0.3)).arrange(DOWN, buff=0.25)
        cards.move_to([0, 0.4, 0])
        self.say("생명 과학이 우리 생활에 이용되는 예",
                 "곰팡이를 이용해 질병을 치료하는 약을 만들고, 균류로 생물 농약을 만들어요. 바닷속 원생생물로 생물 연료를 만들고, 세균을 이용해 하수 처리장에서 오염된 물을 정화해요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        self.play(FadeOut(cards), run_time=0.4)
        nt = text_card([f"생명 과학에서 이용되는 생물도 {g('소중하게')} 다루어요"], size=38).move_to([0, 0.4, 0])
        self.say(f"생물도 {g('생명을 가진 존재')}예요",
                 "생명 과학에서 이용되는 생물도 생명을 가진 존재이므로 소중하게 다루어야 해요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("생명 과학")


class w4u14(W4U14):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
