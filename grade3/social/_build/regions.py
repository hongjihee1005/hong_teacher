# 지역마다 달라지는 자료. 차시 열쇠 → 지역 열쇠 → {hd: 활동 1 물음, look: 찾아가 볼 곳, links, pics, items}. 지역 열쇠와 이름은 grade4/social/_build/region.js의 RG와 같게.
# items: (옛날 old·이어짐 both·오늘날 now, 이모지, 카드 글, 풀이, 그림 이름)
def g(t, d, u, e='🏛️'): return dict(e=e, t=t, d=d, u=u)
R = {}
R['1u2-l2122'] = {
 'busan': dict(ask='부산을 조사했어요. 어디에 놓을까요?', look='예) 부산근현대역사관',
   links=[g('부산역사문화대전', '부산의 옛 모습과 생활 이야기 찾아보기', 'https://busan.grandculture.net/')],
   photos={'market': 'jagalchi', 'port': 'port'},
   pics={
    'net': ('그물을 말리는 바닷가', 'sea; fishboat@350,190*.75; enet@120; oldman:hold/smile@270'),
    'low': ('나무로 만든 낮은 집들', 'plain:yellow; oldtown@240,236*1.6'),
    'peddle': ('항아리를 이고 생선을 파는 사람', 'plain:warm; oldwoman:walk/smile@240; ejarhead@240,104; oldtown@385,236*.6'),
    'boat': ('바다로 나가는 고기잡이배', 'ocean; fishboat@240,205*1.1'),
    'high': ('높은 건물이 많은 바닷가', 'plain:blue; skyline@240,238*1.2'),
    'tour': ('구경하러 온 사람들', 'sea; dad:hold/happy@110; girl3:cheer/happy@230; woman:wave/happy+sunhat@350')},
   items=[
    ('old', '🎣', '마을 사람 대부분이 물고기 잡는 일을 했어요.', '오늘날에는 여러 가지 일을 하는 사람이 많아졌어요.', 'net'),
    ('old', '🛖', '나무로 만든 낮은 집이 줄지어 있었어요.', '지금은 이런 집을 보기 어려워요.', 'low'),
    ('old', '🏺', '항아리를 머리에 이고 다니며 생선을 팔았어요.', '지금은 시장이나 가게에서 생선을 사요.', 'peddle'),
    ('both', '🐟', '큰 시장에서 싱싱한 수산물을 사고팔아요.', '자갈치 시장은 옛날에 이어 오늘날에도 붐비는 수산물 시장이에요.', 'market'),
    ('both', '⚓', '항구에 여러 배가 드나들어요.', '배의 모습은 달라졌어도 항구는 이어지고 있어요.', 'port'),
    ('both', '⛵', '배를 타고 나가 물고기를 잡는 사람이 있어요.', '사람 수는 줄었지만 고기잡이는 지금도 이어져요.', 'boat'),
    ('now', '🏢', '바닷가에 아주 높은 건물이 늘어섰어요.', '옛날에는 볼 수 없던 모습이에요.', 'high'),
    ('now', '📸', '관광객을 맞이하는 일을 하는 사람이 많아졌어요.', '구경하러 오는 사람이 늘면서 하는 일도 다양해졌어요.', 'tour')]),
 'seoul': dict(ask='서울을 조사했어요. 어디에 놓을까요?', look='예) 서울역사박물관',
   links=[g('서울역사박물관', '옛 서울의 사진과 물건 찾아보기', 'https://museum.seoul.go.kr/')],
   pics={
    'tram': ('종로를 달리던 전차', 'street; tram@240'),
    'ice': ('언 한강에서 얼음을 잘라 내는 사람', 'snow; rice@250; oldman:hold/smile@110'),
    'naru': ('나룻배로 강을 건너는 사람', 'river; gnaru@240,222; commoner:hold/smile@210,205*.7'),
    'mkt': ('물건을 사고파는 시장', 'plain:warm; mstall@120; mstall@360; grandma:wave/smile@240'),
    'gate': ('도시 한가운데 남아 있는 옛 문', 'street; hanokp:gate@240'),
    'stn': ('기차를 타러 가는 사람', 'street; eseoul@275,176*.95; woman:walk/smile@60'),
    'sub': ('지하철을 기다리는 사람들', 'subway; subwaydoor@240; boy:wave/happy@110; mom:stand/smile@370'),
    'hanb': ('한복을 빌려 입은 관광객', 'plain:pink; hanokp:gate@240; woman:cheer/happy+hanbok@80; adult:wave/happy+hanbok+sk3@400')},
   items=[
    ('old', '🚋', '길 위를 달리는 전차를 타고 다녔어요.', '서울의 전차는 1899년에 생겨 1968년에 없어졌어요. 지금은 지하철과 버스를 많이 타요.', 'tram'),
    ('old', '🧊', '겨울에 꽁꽁 언 한강에서 얼음을 잘라 냈어요.', '여름에 쓰려고 모아 두었어요. 지금은 냉장고로 얼음을 얼려요.', 'ice'),
    ('old', '🛶', '나룻배를 타고 한강을 건너다녔어요.', '지금은 한강에 다리가 많아서 차와 지하철로 건너요.', 'naru'),
    ('both', '🛍️', '남대문 시장에서 여러 가지 물건을 사고팔아요.', '파는 물건은 달라졌지만 남대문 시장은 오늘날에도 이어지고 있어요.', 'mkt'),
    ('both', '🏯', '도시 한가운데에서 숭례문을 볼 수 있어요.', '조선 시대에 세운 문이에요. 2008년에 불이 났지만 고쳐서 지금도 볼 수 있어요.', 'gate'),
    ('both', '🚉', '다른 지역으로 가려는 사람들이 서울역에 모여요.', '역 건물은 새로 지었지만 서울역은 지금도 기차를 타는 곳이에요.', 'stn'),
    ('now', '🚇', '땅속을 달리는 지하철을 타고 학교와 회사에 가요.', '서울 지하철은 1974년에 처음 생겼어요.', 'sub'),
    ('now', '👘', '여러 나라에서 온 관광객이 한복을 빌려 입고 궁궐을 구경해요.', '한복을 빌려주는 가게처럼 새로 생긴 일도 많아요.', 'hanb')]),
 'gangwon': dict(ask='강원을 조사했어요. 어디에 놓을까요?', look='예) 태백석탄박물관',
   links=[g('디지털강릉문화대전', '강릉의 옛 모습과 생활 이야기 찾아보기', 'https://gangneung.grandculture.net/'), g('디지털삼척문화대전', '삼척의 옛 모습과 생활 이야기 찾아보기', 'https://samcheok.grandculture.net/')],
   pics={
    'mine': ('탄광 앞에 선 광부', 'mountain; rmine@210; worker:hold/smile@410'),
    'gye': ('소 두 마리로 밭을 가는 사람', 'mountain; rgyeori@270; commoner:point/smile@95'),
    'neowa': ('산속 마을의 너와집', 'forest; eneowa@240'),
    'deok': ('겨울 덕장에 넌 명태', 'snow; rdeok@190; grandpa:point/smile@400'),
    'gam': ('감자를 거둔 할머니', 'mountain; potato@270,225*1.4; grandma:hold/smile@110'),
    'dano': ('강릉단오제의 탈놀이', 'plain:yellow; banner:강릉단오제@240,45; talchum@240; girl:cheer/happy@90; boy2:wave/happy@390'),
    'ski': ('스키를 타러 온 아이', 'snow; skier@245,244*1.3; girl2:cheer/happy+winterhat@240,226'),
    'ktx': ('산이 많은 곳을 달리는 고속 열차', 'mountain; gktx@240')},
   items=[
    ('old', '⛏️', '탄광에서 석탄을 캐는 광부가 아주 많았어요.', '석탄을 쓰는 집이 줄면서 탄광이 거의 다 문을 닫았어요.', 'mine'),
    ('old', '🐂', '소 두 마리가 함께 끄는 쟁기로 밭을 갈았어요.', '이런 쟁기를 ‘겨리’라고 해요. 지금은 주로 기계로 밭을 갈아요.', 'gye'),
    ('old', '🛖', '산속 마을에서 나무판자로 지붕을 이은 집에 살았어요.', '둘레에 많은 나무로 지은 너와집이에요. 지금은 몇 채만 남아 있어요.', 'neowa'),
    ('both', '🐟', '추운 겨울에 명태를 널어 말려요.', '얼었다 녹았다 하며 마르면 황태가 돼요. 겨울이면 지금도 볼 수 있어요.', 'deok'),
    ('both', '🥔', '산비탈 밭에서 감자를 길러요.', '서늘한 곳에서 잘 자라는 감자를 옛날에 이어 지금도 많이 길러요.', 'gam'),
    ('both', '👺', '강릉에서 단오 무렵에 큰 잔치를 열어요.', '강릉단오제는 옛날부터 이어 온 잔치예요. 탈놀이도 볼 수 있어요.', 'dano'),
    ('now', '⛷️', '눈 덮인 산에 만든 스키장에 사람들이 놀러 와요.', '산과 눈을 이용한 놀이 시설이 생기고 새로운 일도 생겼어요.', 'ski'),
    ('now', '🚄', '서울에서 강릉까지 고속 열차로 두 시간쯤 걸려요.', '2017년에 고속 철도가 생겨 오가는 시간이 많이 줄었어요.', 'ktx')]),
 'jeju': dict(ask='제주를 조사했어요. 어디에 놓을까요?', look='예) 해녀박물관',
   links=[g('디지털제주문화대전', '제주의 옛 모습과 생활 이야기 찾아보기', 'https://jeju.grandculture.net/'), g('해녀박물관', '해녀가 쓰던 물건과 생활 모습 찾아보기', 'https://www.jeju.go.kr/haenyeo')],
   pics={
    'heo': ('물을 길어 나르던 물허벅', 'plain:mint; rheo@330*1.5; oldwoman:walk/smile@170'),
    'choga': ('줄로 지붕을 묶은 제주 초가', 'plain:blue; rjchoga@240*1.3'),
    'tewu': ('통나무를 엮어 만든 배, 테우', 'ocean; gdtte@240; commoner:stand/smile@225,212*.8'),
    'hae': ('바다에서 물질하는 해녀', 'ocean; rhaenyeo@230*1.4'),
    'wall': ('검은 돌담을 두른 밭', 'mountain; rwall@240'),
    'gyul': ('귤을 거두는 할머니', 'plain:yellow; rgyul@115*1.2; rgyul@365*1.2; grandma:hold/smile@240'),
    'air': ('제주로 가는 비행기', 'sea; plane@240,105*1.2; dad:wave/happy+sunhat@110; girl3:cheer/happy@370'),
    'wind': ('바닷가의 풍력 발전기', 'sea; rwind@120; rwind@250*.85; rwind@370')},
   items=[
    ('old', '🏺', '물허벅에 물을 길어 등에 지고 날랐어요.', '바람이 세고 돌이 많아 머리에 이지 않고 등에 졌어요. 지금은 집집마다 수돗물이 나와요.', 'heo'),
    ('old', '🛖', '풀로 지붕을 덮고 줄로 꽁꽁 묶은 초가에 살았어요.', '바람이 센 제주에서 지붕이 날아가지 않게 했어요. 지금은 민속 마을 같은 곳에 남아 있어요.', 'choga'),
    ('old', '🛶', '통나무를 엮어 만든 배를 타고 물고기를 잡았어요.', '이런 배를 ‘테우’라고 해요. 지금은 축제 때 볼 수 있어요.', 'tewu'),
    ('both', '🤿', '해녀가 바닷속에 들어가 전복과 소라를 따요.', '해녀의 수는 많이 줄었지만 지금도 물질을 해요.', 'hae'),
    ('both', '🪨', '밭 둘레에 검은 돌로 담을 쌓아요.', '돌담은 센 바람을 막아 줘요. 오늘날에도 제주 곳곳에서 볼 수 있어요.', 'wall'),
    ('both', '🍊', '따뜻한 날씨를 이용해 귤을 길러요.', '옛날에는 임금에게 바치던 귀한 과일이었어요. 지금은 훨씬 많이 길러요.', 'gyul'),
    ('now', '✈️', '많은 관광객이 비행기를 타고 찾아와요.', '비행기를 타면 한 시간쯤에 올 수 있어 관광객을 맞는 일이 많아졌어요.', 'air'),
    ('now', '💨', '바닷가에 바람으로 전기를 만드는 발전기가 서 있어요.', '제주의 센 바람을 오늘날에는 전기를 만드는 데 써요.', 'wind')]),
}
def put(L, k):
    """차시 L에 지역 자료를 붙임. 처음 화면은 부산"""
    out = {}
    for r, v in R[k].items():
        for p, x in v['pics'].items(): L['pics'][f'{r}_{p}'] = x
        out[r] = dict(ask=v['ask'], look=v['look'], links=v['links'], items=[dict(k=a, e=e, x=x, w=w, p=f'{r}_{p}') for a, e, x, w, p in v['items']])
        for p, x in v.get('photos', {}).items(): L.setdefault('photos', {})[f'{r}_{p}'] = x
    L['regions'] = out; L['act1'].update(ask=out['busan']['ask'], items=out['busan']['items'])
