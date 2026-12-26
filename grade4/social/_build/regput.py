"""우리 지역 고르기를 차시에 붙임(3·4학년 함께 씀). 화면은 region.js, 3학년 21~22차시의 큰 자료집은 grade3/social/_build/regions.py.
지역 자료 v: links · items(활동 1 나누기 카드: 답, 이모지, 글, 풀이, 그림) · set([(활동 'act1'|'act2', 활동 차례, 바꿀 내용)]) · pics(이름 → (그림 이름, 장면 글)) · photos(이름 → photos.json 이름)
opt=True면 지역을 고르지 않아도 수업을 시작할 수 있음(누리집만 이어 주는 차시), book은 지역 자료집이 있는 차시 주소."""
import os, sys
sys.path.append(os.path.normpath(os.path.dirname(os.path.abspath(__file__)) + '/../../../grade3/social/_build'))
def attach(L, data, opt=False, book=''):
    out = {}
    for r, v in data.items():
        for p, x in v.get('pics', {}).items(): L.setdefault('pics', {})[f'{r}_{p}'] = x
        for p, x in v.get('photos', {}).items(): L.setdefault('photos', {})[f'{r}_{p}'] = x
        o = out[r] = {k: v[k] for k in ('ask', 'look', 'links') if v.get(k)}
        if v.get('items'): o['items'] = [dict(k=a, e=e, x=x, w=w, **({'p': f'{r}_{p}'} if p else {})) for a, e, x, w, p in v['items']]
        if v.get('set'): o['set'] = v['set']
    L['regions'] = out
    if opt: L['regOpt'] = 1
    if book: L['bookUrl'] = book
    b = out['busan']
    if b.get('items'): L['act1'].update(items=b['items'], **({'ask': b['ask']} if b.get('ask') else {}))
    for a, i, x in b.get('set', []): L[a]['problems'][i].update(x)
def scenes():
    """21~22차시에 만든 지역 그림: 지역 → 이름 → (그림 이름, 장면 글)"""
    import regions as g
    k = '1u2-l2122'
    return {r: {**g.R[k][r]['pics'], **g.B[k][r]['pics']} for r in g.R[k]}, {r: {**g.R[k][r].get('photos', {}), **g.B[k][r].get('photos', {})} for r in g.R[k]}
SITE = {'seoul': ('서울특별시', 'https://www.seoul.go.kr/'), 'incheon': ('인천광역시', 'https://www.incheon.go.kr/'), 'gyeonggi': ('경기도', 'https://www.gg.go.kr/'), 'gangwon': ('강원특별자치도', 'https://state.gwd.go.kr/'),
 'sejong': ('세종특별자치시', 'https://www.sejong.go.kr/'), 'daejeon': ('대전광역시', 'https://www.daejeon.go.kr/'), 'chungbuk': ('충청북도', 'https://www.chungbuk.go.kr/'), 'chungnam': ('충청남도', 'https://www.chungnam.go.kr/'),
 'jeonbuk': ('전북특별자치도', 'https://www.jeonbuk.go.kr/'), 'jeonnam': ('전남광주통합특별시', 'https://jeonnam-gwangju.go.kr/'), 'gyeongbuk': ('경상북도', 'https://www.gb.go.kr/'), 'daegu': ('대구광역시', 'https://www.daegu.go.kr/'),
 'ulsan': ('울산광역시', 'https://www.ulsan.go.kr/'), 'gyeongnam': ('경상남도', 'https://www.gyeongnam.go.kr/'), 'busan': ('부산광역시', 'https://www.busan.go.kr/'), 'jeju': ('제주특별자치도', 'https://www.jeju.go.kr/')}
def site(r, d): return [dict(e='🏛️', t=SITE[r][0] + ' 누리집', d=d, u=SITE[r][1])]
def sites(d): return {r: dict(links=site(r, d)) for r in SITE}
