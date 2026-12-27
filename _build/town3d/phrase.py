"""표현 모음 자료 읽기: 줄임말을 풀어 쓴 꼴도 저절로 만듦"""
import re
from pathlib import Path
H = Path(__file__).resolve().parent
P = [(r"\b([Ii])t's (been)\b", r'\1t has \2'), (r"\bI'm\b", 'I am'), (r"\bI'd\b", 'I would'), (r"\bI'll\b", 'I will'), (r"\bI've\b", 'I have'), (r"\b([Yy])ou're\b", r'\1ou are'), (r"\b([Yy])ou'll\b", r'\1ou will'), (r"\b([Ww])e're\b", r'\1e are'), (r"\b([Hh])e's got\b", r'\1e has got'), (r"\b([Ii]t|[Hh]e|[Ss]he|[Tt]hat|[Ww]hat|[Ww]ho|[Ww]here|[Hh]ow|[Tt]here)'s\b", r'\1 is'), (r"\b([Ii]t|[Tt]hat)'ll\b", r'\1 will'), (r"\bcan't\b", 'cannot'), (r"\b([Dd])on't\b", r'\1o not'), (r"\bisn't\b", 'is not'), (r"\baren't\b", 'are not')]
def full(s):
    if s in ("Can't wait!",) or re.search(r"isn't it\?|^Why don't", s): return ''   # 꼬리 물음·Why don't we는 풀면 어색함
    t = s
    for a, b in P: t = re.sub(a, b, t)
    return t if t != s else ''
def load():
    G = []
    for l in (H / 'phrase.txt').read_text(encoding='utf-8').splitlines():
        if not l.strip() or l[0] == '#': continue
        if l.startswith('= '): G.append([l[2:].strip(), []])
        elif l.startswith('- '): a, b = l[2:].split(' | '); G[-1][1].append([a.strip(), b.strip(), []])
        else:
            c = [x.strip() for x in l.split(' | ')]; assert len(c) == 3, l; L = [c[0], *[x.strip() for x in c[2].split(' ~ ')]]; assert len(set(L)) == len(L), l
            G[-1][1][-1][2].append([c[1], [[e, full(e)] for e in L]])
    return G
if __name__ == '__main__':
    from ban import bad
    G = load(); L = [x for g in G for s in g[1] for r in s[2] for e in r[1] for x in e if x]; print('묶음', len(G), '상황', sum(len(g[1]) for g in G), '표현', sum(len(s[2]) for g in G for s in g[1]), '문장', len(L), len(set(L))); print([x for x in L if bad(x)]); print([(e[0], e[1]) for g in G for s in g[1] for r in s[2] for e in r[1] if e[1]][::7]); print([x for x in L if "'" in x and not full(x)][:60])
