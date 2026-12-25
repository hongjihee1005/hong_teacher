"""원본 묶음(data/sets.json) + 교육자팀 고침·그림·놀이(plus/<id>.json) + 목소리 시각(data/voice.json) → 합친 자료"""
import json, re, copy
from pathlib import Path
H = Path(__file__).resolve().parent
SID = lambda s: s['id'].replace('-hjb1', '')

# 표준안 PDF에서 옮길 때 고친 자국(취소선 글)이 함께 들어온 성취기준
STD = [
 ('말하는 이와 말의 내용에 집중하며 듣는다.말하는 이와 말의 내용을 집중하며 듣는다.', '말하는 이와 말의 내용에 집중하며 듣는다.'),
 ('여름철의 에너지 절약 수칙을 알고 습관화한다.여름철 에너지 절약 수칙을 알고 습관화한다.', '여름철의 에너지 절약 수칙을 알고 습관화한다.'),
 ('위험 요인위험요인', '위험 요인'), ('위험요인', '위험 요인'), ('야외 활동에서의야외활동에서의', '야외 활동에서의'), ('일상생활에서일상에서', '일상생활에서'), ('신호동', '신호등'),
 ('보호 장구보호장구', '보호 장구'), ('안전 수칙안전수칙', '안전 수칙'), ('발생되었을발생했을', '발생했을'), ('과정을 모형을 통해과정을 모형으로', '과정을 모형으로'), ('교통수단 관련에 관한', '교통수단에 관한'), ('교통수단에 관한 관련', '교통수단에 관한'),
 ('비교하여며,', '비교하며,'), ('통신수단에 관한관련', '통신수단에 관한'), ('갖는다마을을 갖는다..', '갖는다.'), ('확산되면서확산하면서', '확산되면서'), ('정신적․･정신적', '정신적'), ('신체적․･', '신체적･'), ('표현하는할 수 있는', '표현할 수 있는'),
 ('관련된한', '관련된'), ('의지를 가지고의지를 다지고', '의지를 가지고'), ('필요한 조건을발달하는 데 필요한 조건을', '필요한 조건을'), ('알아예방법을 알아', '알아'), ('방법을 알아예방법을', '방법을'), ('준비 및, 조리', '준비, 조리'), ('담당하고 있는담당하는', '담당하고 있는'),
 ('운동 중 발생할운동 중에 발생할', '운동 중에 발생할'), ('형성에 관심을 갖고 적으로', '형성에 관심을 갖고 적극적으로'), ('우리나라에 주는 공기', '우리나라에 영향을 주는 공기'), ('사람들이 많이 보이는', '사람들이 많이 모이는'), ('생김새와,', '생김새,'), ('실천하는 태도를 지닌다', '실천하는 태도를 지닌다'),
]
def links(ls):
    out, seen = [], set()
    for x in ls:
        t = re.sub(r'\s+', ' ', x['std']).strip()
        if not re.match(r'\[\d', t) or re.match(r'\[\d단계\]', t): continue
        t = t.replace('[2-슬-01-01]', '[2슬01-01]').replace('[1안04-04]', '[2안04-04]')
        for a, b in STD: t = t.replace(a, b)
        t = re.sub(r'\.\.+$', '.', t)
        if not t.endswith('.'): t += '.'
        k = t.split(']')[0]
        if k in seen: continue
        seen.add(k); out.append({**x, 'std': t})
    return out

def setp(o, path, v):
    ks = path.split('.')
    for k in ks[:-1]: o = o[int(k)] if isinstance(o, list) else o[k]
    k = ks[-1]
    if isinstance(o, list): o[int(k)] = v
    else: o[k] = v

def timing(L, t):
    if t and len(t['d']) == len(L['vid']) and t['x'] == [v['s'] for v in L['vid']]:
        a = 0
        for v, d in zip(L['vid'], t['d']): v['t'] = round(a, 2); v['d'] = d; a += d
        L['voice'] = 1

ADJ = '학년 수준(어휘·문장 길이·활동)은 제작 시 조정했습니다. 성취기준 번호는 7대 표준안 자료집에 실린 그대로이며 대부분 2015 개정 교육과정의 번호입니다.'

ADJ2 = '성취기준은 2022 개정 교육과정의 번호와 문장입니다. 학년 수준(어휘·문장 길이·활동)은 제작할 때 맞추었습니다.'
# 표준안 말고 더 넣은 근거(장·장면의 src에 이름표를 쓰면 출처로 나옴)
EXTRA = {
 'cpr25': {'t': '질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」', 'u': 'https://www.kacpr.org/download/2025%EB%85%84%20%ED%95%9C%EA%B5%AD%20%EC%8B%AC%ED%8F%90%EC%86%8C%EC%83%9D%EC%88%A0%20%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8.pdf'},
 'apt': {'t': '「아파트 화재 피난행동요령 방송 안내문(관리사무소용)」(군산시 누리집)', 'u': 'https://www.gunsan.go.kr/_cms/board/eFileDownload/111/1431705/731712b3f4812e1ce116990f9e247285'},
}
AREA = ['안전', '건강', '인성', '인권', '정보·디지털', '다문화', '통일', '독도']
def news():
    """안전 밖의 새 묶음 new/<id>.json — 글·그림·놀이가 한 파일에 다 있음(plus 없음). 점검 node plus_check.js <id>"""
    std = dict(re.match(r'\[(.+?)\] (.+)', x).groups() for x in (H / 'data' / 'std2022.txt').read_text('utf-8').splitlines() if x)
    out = []
    for f in sorted((H / 'new').glob('g?-?-?.json')):
        try: s = json.loads(f.read_text('utf-8'))
        except ValueError: continue  # 쓰는 중인 파일
        s = {**s, 'id': s['id'] + '-hjb1', 'links': [{'std': f'[{k}] {std[k]}', 'from': '2022 개정 교육과정'} for k in s.pop('std') if k in std],
             'adj': ADJ2, 'maker': '제작: 초등교사 홍지희', 'at': s.get('at', 1798070400000), 'batch': f"{s['sub']} {len(s['lessons'])}차시 묶음", 'vv': 5, 'done': True}
        out.append(s)
    return out

def load(only=None, voice=True):
    data = json.loads((H / 'data' / 'sets.json').read_text('utf-8'))
    vf = H / 'data' / 'voice.json'
    V = json.loads(vf.read_text('utf-8')) if voice and vf.exists() else {}
    out = []
    for s0 in data['sets']:
        sid = SID(s0)
        if only and sid not in only: continue
        s = copy.deepcopy(s0)
        s['links'] = links(s.get('links') or [])
        s['adj'] = ADJ
        f = H / 'plus' / f'{sid}.json'
        try: P = json.loads(f.read_text('utf-8')) if f.exists() else None
        except ValueError: P = None  # 쓰는 중인 파일(점검은 plus_check.js가 함)
        if P and len(P['lessons']) != len(s['lessons']): P = None  # 아직 다 쓰지 않은 묶음
        for i, L in enumerate(s['lessons']):
            Q = P['lessons'][i] if P else None
            if Q:
                for x in Q.get('fix') or []:
                    try: setp(L, x['p'], x['v'])
                    except Exception as e: raise SystemExit(f"{sid} {i+1}차시 고침 경로 {x['p']}: {e}")
                for v, a in zip(L['vid'], Q['vid']): v['art'] = a
                for v, a in zip(L['ppt'], Q['ppt']): v['art'] = a
                for w in L['ws']:
                    if w['k'] == 'scene' and Q.get('ws'): w['art'] = Q['ws']
                L['play'] = Q['play']
            timing(L, V.get(sid, {}).get(str(i)))
        for k, v in EXTRA.items():
            if any(k in (x.get('src') or []) for L in s['lessons'] for x in L['ppt'] + L['vid']): s['src'][k] = v
        s['vv'] = 5
        s['done'] = bool(P)
        out.append(s)
    for s in news():
        sid = SID(s)
        if only and sid not in only: continue
        for i, L in enumerate(s['lessons']): timing(L, V.get(sid, {}).get(str(i)))
        out.append(s)
    return out, data.get('at')
