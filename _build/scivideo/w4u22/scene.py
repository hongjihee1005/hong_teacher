"""「과학 낱말 사전」 4학년 2학기 2단원 — 생물과 환경 (낱말 9개: 생물 요소 · 비생물 요소, 생태계, 생산자, 소비자, 분해자,
먹이사슬, 먹이그물, 환경오염, 생태계 보전)

바탕: grade4/science/sem2/u2-1 ~ u2-7.html (원본 grade4/science/_build_tb/src2/u2-*.html)
  생물 요소 · 비생물 요소(u2-1 '자연에서 동물이나 식물 등과 같이 살아 있는 것' · '햇빛, 물, 공기, 흙 등과 같이 살아 있지 않은 것',
    '버섯, 곰팡이, 세균은 동물도 식물도 아니지만 살아 있는 생물이므로 생물 요소', '자라는가?, 번식하는가?'),
  생태계(u2-1 '한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 이르는 말', 쓰러진 나무 아래 공간처럼 작은 생태계 ·
    섬처럼 큰 생태계, 연못 생태계 예),
  생산자 · 소비자 · 분해자(u2-2 '생산자는 스스로 양분을 만들고, 소비자는 다른 생물을 먹고, 분해자는 죽은 생물체나 배출물을 분해해
    양분을 얻고 다른 생물이 이용할 수 있게 해요', 카드 뒷면 괭이밥·애벌레·버섯과 곰팡이, 지렁이는 소비자, 분해자가 사라지면),
  먹이사슬 · 먹이그물(u2-3 '생물이 서로 먹고 먹히는 관계가 사슬처럼 한 방향으로 연결된 것', '여러 개의 먹이사슬이 그물처럼 복잡하게
    얽혀 있는 것', 영상 풀 → 메뚜기 → 개구리, 화살표 '먹이가 되는 생물 → 먹는 생물', 먹이그물이 복잡하면 안정적),
  환경오염(u2-4 '인간의 활동으로 환경이 더러워지거나 훼손되는 현상 · 대기오염, 수질오염, 토양오염 등', 기름 유출 영향, 원인 나누기),
  생태계 보전(u2-5 '일회용품의 사용을 줄이면 생태계를 보전하는 데 도움이 돼요', 생태통로·물고기 이동 통로·새 충돌 막는 스티커·
    생태계 보호 구역, u2-6 생태계 보전이 중요한 까닭).
  '생태계 보전' 낱말 자체의 뜻 문장은 앱에 없어 한눈에 쏙 문장('일회용품의 사용을 줄이면 생태계를 보전하는 데 도움이 됩니다')을 뜻 자리에 씀.
실제 그림: photos/w4u22/ (WANT.md), 다시 씀 f3ep05/rabbit · w4u14/mushrooms
미리보기: MEDIA=media_p/w4u22 ./render.sh w4u22 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u22
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, GrowArrow, Indicate, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u22 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "tree": (420, 330), "stream": (1150, 820), "rock": (700, 800), "butterfly": (1000, 380),
    "clover": (900, 600),
    "rabbit": (960, 560),
    "mush": (780, 300),
    "oil": (960, 700),
    "bridge": (960, 480),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W4U22(WordScene):
    GRADE, SEM = 4, 2
    UNIT = 2
    EP_TITLE = "생물과 환경"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["생물 요소 · 비생물 요소", "생태계", "생산자", "소비자", "분해자", "먹이사슬", "먹이그물", "환경오염",
                    "생태계 보전"],
                   "오늘은 생물과 환경 단원의 낱말 아홉 개를 배워요. 생물 요소와 비생물 요소, 생태계, 생산자, 소비자, 분해자, "
                   "먹이사슬, 먹이그물, 환경오염, 생태계 보전이에요.", per_row=3)
        self.w_factors()
        self.w_ecosystem()
        self.w_producer()
        self.w_consumer()
        self.w_decomposer()
        self.compare()
        self.w_chain()
        self.w_web()
        self.w_pollution()
        self.w_conserve()
        self.quiz([
            (["한 지역에서 서로 영향을 주고받는", "생물 요소와 비생물 요소를 통틀어 이르는 말"], "ㅅㅌㄱ", "생태계",
             "한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 이르는 말은 무엇일까요?", "정답은 생태계예요."),
            (["햇빛 등을 이용해", "스스로 양분을 만드는 생물"], "ㅅㅅㅈ", "생산자",
             "햇빛 등을 이용해 스스로 양분을 만드는 생물은 무엇일까요?", "정답은 생산자예요."),
            (["생물의 먹이 관계가", "서로 복잡하게 얽혀 있는 것"], "ㅁㅇㄱㅁ", "먹이그물",
             "생물의 먹이 관계가 서로 복잡하게 얽혀 있는 것을 무엇이라고 할까요?", "정답은 먹이그물이에요."),
            (["인간의 활동으로 환경이", "더러워지거나 훼손되는 현상"], "ㅎㄱㅇㅇ", "환경오염",
             "인간의 활동으로 환경이 더러워지거나 훼손되는 현상은 무엇일까요?", "정답은 환경오염이에요."),
        ])
        self.closing(f"{g('생물 요소')}와 {b_('비생물 요소')}가 영향을 주고받는 {o('생태계')}\n우리의 작은 실천이 생태계 보전에 도움이 돼요",
                     next_preview="과학 낱말 사전 4학년 · 여러 가지 기체")
        self.wait(0.5)

    # ── 1. 생물 요소 · 비생물 요소 ──
    def w_factors(self):
        self.word_intro(1, "생물 요소 · 비생물 요소", ["생물 요소: 살아 있는 것", "비생물 요소: 살아 있지 않은 것"],
                        "첫 번째 낱말은 생물 요소와 비생물 요소예요. 생물 요소, 비생물 요소.",
                        "자연에서 동물이나 식물 등과 같이 살아 있는 것을 생물 요소, 햇빛, 물, 공기, 흙 등과 같이 살아 있지 않은 것을 "
                        "비생물 요소라고 해요.",
                        sub_mean=f"{g('생물 요소')}는 살아 있고, {b_('비생물 요소')}는 살아 있지 않아요", head_size=48)
        ph = F.photo("w4u22/forest_eco", height=4.5).move_to([0, 0.05, 0])
        self.say("숲 생태계를 구성하는 요소를 찾아봐요", "숲 생태계를 구성하는 요소를 찾아봐요.")
        self.play(FadeIn(ph), run_time=0.6)
        a1, t1 = F.callout(ph, P["tree"], g("나무"), to=(-1.6, 0.9), size=34, color=GREEN)
        a2, t2 = F.callout(ph, P["butterfly"], g("나비"), to=(1.4, 1.0), size=34, color=GREEN)
        self.say(f"{g('생물 요소')}: 나무, 풀, 나비", "나무, 풀, 나비는 살아 있는 생물 요소예요.")
        self.play(GrowArrow(a1), FadeIn(t1), GrowArrow(a2), FadeIn(t2), run_time=0.6)
        self.settle()
        a3, t3 = F.callout(ph, P["stream"], b_("물"), to=(1.6, -0.6), size=34, color=BLUE)
        a4, t4 = F.callout(ph, P["rock"], b_("돌 · 흙"), to=(-1.8, -0.7), size=34, color=BLUE)
        self.say(f"{b_('비생물 요소')}: 햇빛, 물, 공기, 흙, 돌", "햇빛, 물, 공기, 흙, 돌은 살아 있지 않은 비생물 요소예요.")
        self.play(GrowArrow(a3), FadeIn(t3), GrowArrow(a4), FadeIn(t4), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        n1 = text_card(["자라는가?", "번식하는가?"], size=40, w=5.0).move_to([-3.4, 0.3, 0])
        row = VGroup(*[K.item(n, 1.3, 1.0, 28) for n in ("버섯", "곰팡이", "세균")]).arrange(RIGHT, buff=0.5)
        n2 = VGroup(row, T("모두 생물 요소", 36, GREEN)).arrange(DOWN, buff=0.35).move_to([3.2, 0.3, 0])
        self.say("생물인지 아닌지 생각하며 분류해요",
                 "자라는가, 번식하는가처럼 생물인지 아닌지 생각하며 분류해요.")
        self.play(FadeIn(n1, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.say(f"버섯 · 곰팡이 · 세균은 {g('생물 요소')}",
                 "버섯, 곰팡이, 세균은 동물도 식물도 아니지만 살아 있는 생물이므로 생물 요소예요.")
        self.play(FadeIn(n2, lag_ratio=0.2), run_time=0.7)
        self.settle()
        self.repeat("생물 요소, 비생물 요소", "다시 한번 말해 봐요. 생물 요소, 비생물 요소.")

    # ── 2. 생태계 ──
    def w_ecosystem(self):
        self.word_intro(2, "생태계", ["한 지역에서 서로 영향을 주고받는", "생물 요소와 비생물 요소를 통틀어 이르는 말"],
                        "두 번째 낱말은 생태계예요. 생태계.",
                        "한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 생태계라고 해요.",
                        sub_mean=f"생물 요소 + 비생물 요소 = {o('생태계')}")
        c1 = text_card([o("작은 생태계"), "쓰러진 나무 아래 공간"], size=36, w=5.4)
        c2 = text_card([o("큰 생태계"), "섬"], size=36, w=5.4)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6).move_to([0, 0.9, 0])
        self.say("생태계의 종류와 크기는 다양해요",
                 "생태계의 종류와 크기는 다양해요. 쓰러진 나무 아래 공간처럼 작은 생태계도 있고, 섬처럼 큰 생태계도 있어요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.6)
        self.settle()
        bio = VGroup(*[K.item(n, 1.1, 0.9, 26) for n in ("개구리", "부레옥잠", "소금쟁이")]).arrange(RIGHT, buff=0.35)
        abio = VGroup(*[K.item(n, 1.1, 0.9, 26) for n in ("공기", "흙", "물")]).arrange(RIGHT, buff=0.35)
        lb = T("생물 요소", 30, GREEN).next_to(bio, UP, buff=0.15)
        la = T("비생물 요소", 30, BLUE).next_to(abio, UP, buff=0.15)
        pond = VGroup(VGroup(lb, bio), VGroup(la, abio)).arrange(RIGHT, buff=1.0).scale(1.2).move_to([0, -1.3, 0])
        self.say(f"예: {o('연못 생태계')}",
                 "연못 생태계는 공기, 흙, 물 같은 비생물 요소와 개구리, 부레옥잠, 소금쟁이 같은 생물 요소로 이루어져 있어요.")
        self.play(FadeIn(pond, lag_ratio=0.15), run_time=0.8)
        self.settle()
        self.repeat("생태계")

    # ── 3. 생산자 ──
    def w_producer(self):
        self.word_intro(3, "생산자", ["스스로 양분을 만드는 생물"],
                        "세 번째 낱말은 생산자예요. 생산자.",
                        "생태계를 구성하는 생물 요소는 그 역할에 따라 생산자, 소비자, 분해자로 분류할 수 있어요. "
                        "생산자는 스스로 양분을 만들어요.",
                        sub_mean=f"{g('생산자')}는 스스로 양분을 만들어요")
        ph = F.photo("w4u22/clover", height=4.5).move_to([0, 0.05, 0])
        self.say("햇빛을 받는 토끼풀", "햇빛을 받고 있는 토끼풀이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["clover"], "토끼풀", to=(2.4, 1.2), size=36, color=GREEN)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.5)
        self.say(f"햇빛 등을 이용해 {g('스스로 양분')}을 만들어요",
                 "괭이밥과 개망초는 햇빛 등을 이용해 스스로 양분을 만들어요. 그래서 생산자예요.")
        self.settle()
        self.repeat("생산자")

    # ── 4. 소비자 ──
    def w_consumer(self):
        self.word_intro(4, "소비자", ["다른 생물을 먹이로 하여 살아가는 생물"],
                        "네 번째 낱말은 소비자예요. 소비자.",
                        "소비자는 다른 생물을 먹고 양분을 얻어요. 다른 생물을 먹이로 하여 살아가요.",
                        sub_mean=f"{o('소비자')}는 다른 생물을 먹어요")
        ph = F.photo("f3ep05/rabbit", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "토끼", size=34)
        self.say("토끼는 풀을 먹어요", "토끼는 풀을 먹어요. 토끼는 소비자예요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        ex = VGroup(text_card(["애벌레는 잎을 먹어요"], size=32, w=5.6),
                    text_card(["박새는 애벌레를 먹어요"], size=32, w=5.6),
                    text_card(["달팽이는 식물의 잎을 먹어요"], size=32, w=5.6)).arrange(DOWN, buff=0.25).move_to([3.4, 0.3, 0])
        self.say("애벌레 · 박새 · 달팽이도 소비자",
                 "애벌레는 잎을 먹어요. 박새는 애벌레를 먹어요. 달팽이는 식물의 잎을 먹는 소비자예요.")
        self.play(FadeIn(ex, lag_ratio=0.25), run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        w = K.item("지렁이", 2.2, 1.6, 34).move_to([-3.5, 0.2, 0])
        nt = text_card(["지렁이는 썩은 나뭇잎 같은", "다른 생물을 먹고 살아가므로", f"{o('소비자')}예요"], size=34, w=6.6).move_to([2.4, 0.2, 0])
        self.say(f"헷갈리기 쉬운 {o('지렁이')}",
                 "축축한 땅속에 살며 썩은 나뭇잎 등을 먹는 지렁이는 무엇일까요? 지렁이는 썩은 나뭇잎 같은 다른 생물을 먹고 살아가므로 소비자예요.")
        self.play(FadeIn(w), FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("소비자")

    # ── 5. 분해자 ──
    def w_decomposer(self):
        self.word_intro(5, "분해자", ["죽은 생물체나 배출물을 분해해 양분을 얻고", "다른 생물이 이용할 수 있게 하는 생물"],
                        "다섯 번째 낱말은 분해자예요. 분해자.",
                        "분해자는 죽은 생물체나 배출물을 분해해 양분을 얻고, 다른 생물이 이용할 수 있게 해요.",
                        sub_mean=f"{b_('분해자')}는 죽은 생물체를 분해해요")
        ph = F.photo("w4u14/mushrooms", width=6.4).move_to([-3.2, 0.3, 0])
        a, t = F.callout(ph, P["mush"], "버섯", to=(1.6, 1.0), size=34)
        self.say("죽은 나무에 자란 버섯", "낙엽과 죽은 생물체를 버섯과 곰팡이가 분해해 양분을 얻어요. 그래서 분해자예요.")
        self.play(FadeIn(ph), run_time=0.6)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.5)
        nt = text_card(["분해자가 분해한 양분은", f"다른 생물이 {g('다시 이용')}할 수 있어요"], size=32, w=5.8).move_to([3.4, 0.9, 0])
        self.say("분해한 양분은 다시 이용돼요", "분해자가 분해한 양분은 다른 생물이 다시 이용할 수 있어요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        nt2 = text_card([f"분해자가 {r_('사라지면')}", "죽은 생물체와 배출물이", "분해되지 않고 계속 쌓여요"], size=32, w=5.8).move_to([3.4, -1.1, 0])
        self.say(f"분해자가 {r_('사라지면')}",
                 "분해자가 사라지면 죽은 생물체나 배출물이 분해되지 않고 계속 쌓여, 생태계가 죽은 생물체와 배출물로 가득 차게 될 거예요.")
        self.play(FadeIn(nt2, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("분해자")

    # ── 생산자 · 소비자 · 분해자 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        cards = VGroup(*[text_card(l, size=36, w=4.2) for l in
                         ([g("생산자"), "스스로", "양분을 만들어요", "토끼풀 · 괭이밥"],
                          [o("소비자"), "다른 생물을", "먹이로 해요", "토끼 · 애벌레 · 지렁이"],
                          [b_("분해자"), "죽은 생물체 · 배출물을", "분해해요", "버섯 · 곰팡이 · 일부 세균"])])
        cards.arrange(RIGHT, buff=0.3, aligned_edge=UP).move_to([0, 0.5, 0])
        self.say("생산자 · 소비자 · 분해자를 견주어 봐요",
                 "생산자는 스스로 양분을 만들고, 소비자는 다른 생물을 먹고, 분해자는 죽은 생물체나 배출물을 분해해 양분을 얻고 "
                 "다른 생물이 이용할 수 있게 해요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=1.0)
        self.settle()
        nt = text_card(["세균 중에는 스스로 양분을 만드는 것도 있어서, 분해자는 ‘일부 세균’이라고 말해요"], size=28).move_to([0, -2.0, 0])
        self.say("분해자는 ‘일부 세균’", "세균 중에는 식물처럼 스스로 양분을 만드는 것도 있어서, 분해자는 일부 세균이라고 말해요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        clear_stage(self)

    # ── 6. 먹이사슬 ──
    def w_chain(self):
        self.word_intro(6, "먹이사슬", ["생물이 서로 먹고 먹히는 관계가", "사슬처럼 한 방향으로 연결된 것"],
                        "여섯 번째 낱말은 먹이사슬이에요. 먹이사슬.",
                        "생물이 서로 먹고 먹히는 관계가 사슬처럼 한 방향으로 연결된 것을 먹이사슬이라고 해요.",
                        sub_mean=f"사슬처럼 {o('한 방향')}으로 연결돼요")
        names = ["풀", "메뚜기", "개구리"]
        nd = [K.node(n, 2.0, 1.6, 32) for n in names]
        VGroup(*nd).arrange(RIGHT, buff=1.6).move_to([0, 0.5, 0])
        self.say("메뚜기는 풀을 먹고, 개구리는 메뚜기를 먹어요",
                 "메뚜기는 풀을 먹어요. 개구리는 메뚜기를 먹어요.")
        self.play(FadeIn(nd[0], scale=0.8), run_time=0.4)
        a1 = K.arrow(nd[0], nd[1], RED, 8)
        self.play(FadeIn(nd[1], scale=0.8), GrowArrow(a1), run_time=0.6)
        a2 = K.arrow(nd[1], nd[2], RED, 8)
        self.play(FadeIn(nd[2], scale=0.8), GrowArrow(a2), run_time=0.6)
        note = M(f"화살표: {g('먹이가 되는 생물')} → {r_('먹는 생물')}", 36).move_to([0, -1.6, 0])
        self.say("화살표는 먹이에서 먹는 생물 쪽으로",
                 "화살표는 먹이가 되는 생물에서 먹는 생물 쪽으로 그려요.")
        self.play(FadeIn(note), run_time=0.5)
        self.settle()
        self.repeat("먹이사슬")

    # ── 7. 먹이그물 ──
    def w_web(self):
        self.word_intro(7, "먹이그물", ["여러 개의 먹이사슬이", "그물처럼 복잡하게 얽혀 있는 것"],
                        "일곱 번째 낱말은 먹이그물이에요. 먹이그물.",
                        "여러 개의 먹이사슬이 그물처럼 복잡하게 얽혀 있는 것을 먹이그물이라고 해요.",
                        sub_mean=f"그물처럼 {o('복잡하게')} 얽혀 있어요")
        CP = {'풀': (-4.4, -1.3), '메뚜기': (-1.6, -1.3), '개구리': (1.2, -1.3), '오리': (-0.2, 0.3), '매': (-2.2, 1.6),
              '족제비': (2.2, 1.6)}
        nd = {n: K.node(n, 1.6, 1.25, 28).move_to([x + 0.6, y + 0.1, 0]) for n, (x, y) in CP.items()}
        rel = [('풀', '메뚜기'), ('메뚜기', '개구리'), ('메뚜기', '오리'), ('개구리', '오리'), ('오리', '매'), ('오리', '족제비')]
        self.say("오리는 메뚜기뿐만 아니라 개구리도 먹어요",
                 "풀, 메뚜기, 개구리로 이어지는 먹이사슬에 더해, 오리는 메뚜기뿐만 아니라 개구리도 먹어요. 오리는 매나 족제비에게 잡아먹혀요.")
        self.play(*[FadeIn(nd[n], scale=0.8) for n in nd], run_time=0.7)
        self.play(*[GrowArrow(K.arrow(nd[a], nd[b], RED, 6)) for a, b in rel], run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card(["먹이그물이 복잡하면 한 가지 먹이가", "부족하거나 사라지더라도 다른 먹이를 먹고 살아갈 수 있어",
                        f"생태계가 {g('안정적으로 유지')}되는 데 도움이 돼요"], size=36).move_to([0, 0.4, 0])
        self.say(f"먹이그물이 복잡할수록 {g('안정적')}",
                 "먹이그물이 복잡하면 한 가지 먹이가 부족하거나 사라지더라도 다른 먹이를 먹고 살아갈 수 있어, "
                 "생태계를 안정적으로 유지하는 데 도움이 돼요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        c1 = text_card([o("먹이사슬"), "한 방향으로 연결"], size=38, w=5.2)
        c2 = text_card([o("먹이그물"), "여러 방향으로 얽힘"], size=38, w=5.2)
        VGroup(c1, c2).arrange(RIGHT, buff=0.8).move_to([0, 0.5, 0])
        self.say("먹이사슬과 먹이그물",
                 "먹이사슬은 먹고 먹히는 관계가 한 방향으로 연결되고, 먹이그물은 여러 방향으로 얽혀 있어요. "
                 "실제 생태계의 먹이 관계는 먹이그물로 나타나요.")
        self.play(FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("먹이그물")

    # ── 8. 환경오염 ──
    def w_pollution(self):
        self.word_intro(8, "환경오염", ["인간의 활동으로 환경이", "더러워지거나 훼손되는 현상"],
                        "여덟 번째 낱말은 환경오염이에요. 환경오염.",
                        "인간의 활동으로 환경이 더러워지거나 훼손되는 현상을 환경오염이라고 해요. "
                        "환경오염에는 대기오염, 수질오염, 토양오염 등이 있어요.",
                        sub_mean=f"{r_('대기오염')} · {b_('수질오염')} · {o('토양오염')} 등")
        ph = F.photo("w4u22/oil_spill", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "바다에 유출된 기름", size=32)
        self.say("바다에 기름이 유출되면",
                 "바다에 기름이 유출되면 바닷물 표면에 기름 막이 생겨 햇빛을 막아요. 바닷속 식물이 잘 자라지 못하고, "
                 "바다에 사는 생물의 서식지가 파괴되며, 병에 걸리거나 죽을 수 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        rows = VGroup(text_card([f"{r_('대기오염')}: 매연과 연기"], size=30, w=6.0),
                      text_card([f"{b_('수질오염')}: 하수 · 폐수 · 기름 유출"], size=30, w=6.0),
                      text_card([f"{o('토양오염')}: 지나친 농약 사용 · 쓰레기 배출"], size=30, w=6.3)).arrange(DOWN, buff=0.25)
        rows.move_to([3.45, 0.3, 0])
        self.say("환경오염의 원인",
                 "매연과 연기는 대기오염, 하수, 폐수, 기름 유출은 수질오염, 지나친 농약 사용, 쓰레기 배출, 플라스틱의 과도한 사용은 "
                 "토양오염의 원인이에요.")
        self.play(FadeIn(rows, lag_ratio=0.25), run_time=0.9)
        self.settle()
        self.repeat("환경오염")

    # ── 9. 생태계 보전 ──
    def w_conserve(self):
        self.word_intro(9, "생태계 보전", ["일회용품의 사용을 줄이면", "생태계를 보전하는 데 도움이 돼요"],
                        "마지막 아홉 번째 낱말은 생태계 보전이에요. 생태계 보전.",
                        "일회용품의 사용을 줄이면 생태계를 보전하는 데 도움이 돼요.",
                        sub_mean=f"우리의 실천이 {g('생태계 보전')}에 도움이 돼요")
        ph = F.photo("w4u22/eco_bridge", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, g("생태통로"), size=34)
        self.say(f"{g('생태통로')}를 만들어요",
                 "동물이 안전하게 이동할 수 있도록 도로 위나 아래에 생태통로를 만들어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.settle()
        ex = VGroup(text_card(["물고기 이동 통로"], size=30, w=5.6, pad=0.26),
                    text_card(["새의 충돌을 막는 스티커"], size=30, w=5.6, pad=0.26),
                    text_card(["생태계 보호 구역"], size=30, w=5.6, pad=0.26),
                    text_card(["플라스틱 · 일회용품 줄이기"], size=30, w=5.6, pad=0.26)).arrange(DOWN, buff=0.18).move_to([3.45, 0.15, 0])
        self.say("생태계 보전을 위한 다양한 노력",
                 "물고기 이동 통로, 새의 충돌을 막는 스티커, 생태계 보호 구역도 생태계 보전을 위한 노력이에요. "
                 "우리는 플라스틱 제품의 사용을 줄이고, 쓰레기를 함부로 버리지 않을 수 있어요.")
        self.play(FadeIn(ex, lag_ratio=0.2), run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card(["사람을 포함한 모든 생물은 생태계의 일부이고,", f"우리의 태도와 생활 방식은 {o('생태계에 영향')}을 줘요"],
                       size=36).move_to([0, 0.4, 0])
        self.say("생태계 보전은 왜 중요할까요?",
                 "사람을 포함한 모든 생물은 생태계의 일부이고, 우리의 태도와 생활 방식은 생태계에 영향을 줘요. "
                 "생태계가 파괴되면 회복하는 데 많은 시간과 노력이 필요해요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("생태계 보전")


class w4u22(W4U22):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
