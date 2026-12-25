#!/usr/bin/env python3
"""로고와 내용을 한 묶음으로(2026-12-25 선생님 요청 '배경이 없으면 나오지 않도록', 견본 단계 — 사이트에는 아직 쓰지 않음).

    python3 _build/logo/bind.py 원래.html 만든.html

쪽의 글(HTML)과 스크립트를 로고 그림을 열쇠로 바꿔 적습니다. 로고를 지우거나 다른 그림으로 바꾸면 열쇠가 달라져 내용이 풀리지 않습니다.
열쇠가 맞는지만 보고 막으므로(화면을 재서 막지 않음) 기기나 확장 프로그램 때문에 멀쩡한 자료가 막히지 않습니다.
화면에서 로고를 숨기거나 지우면 막지 않고 로고를 다시 놓습니다(guard.js). 원본 HTML은 그대로 두고 게시할 때 돌리는 용도입니다.
완전한 잠금은 아닙니다: 코드를 잘 아는 사람은 풀 수 있고, 저장소 원본은 그대로 보입니다.
"""
import base64, importlib.util, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
_sp = importlib.util.spec_from_file_location('hj_logo', HERE / 'logo.py'); _l = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_l)
S = _l.URI
URI = re.compile(r'data:[\w/+.-]+;base64,[A-Za-z0-9+/=]{200,}')


def stream(n):
    h = 7
    for c in S: h = (h * 31 + ord(c)) & 0xffffffff
    x = h or 1; out = bytearray(n)
    for i in range(n):
        x ^= (x << 13) & 0xffffffff; x ^= x >> 17; x ^= (x << 5) & 0xffffffff
        out[i] = (x ^ ord(S[i % len(S)])) & 255
    return out


def enc(t):
    """글 → (바꿔 적은 글, 따로 두는 그림들). 그림은 이미 크므로 그대로 두어 파일이 커지지 않게 함"""
    u = []
    def f(m):
        if m[0] == S: return '\x02'
        u.append(m[0]); return f'\x01{len(u) - 1}\x01'
    b = ('HJ1' + URI.sub(f, t)).encode()
    return base64.b64encode((int.from_bytes(b, 'big') ^ int.from_bytes(stream(len(b)), 'big')).to_bytes(len(b), 'big')).decode(), u


def call(fn, t):
    e, u = enc(t)
    return f'<script>{fn}("{e}",{json.dumps(u)})</script>'


def bind(s):
    m = re.search(r'<body[^>]*>', s); j = s.rfind('</body>')
    head, body, tail = s[:m.end()], s[m.end():j], s[j:]
    out, pos = [], 0
    for k in re.finditer(r'<script([^>]*)>(.*?)</script>', body, re.S):
        out.append(('h', body[pos:k.start()])); pos = k.end()
        plain = 'src=' not in k[1] and not re.search(r'type=["\'](?!text/javascript)', k[1])
        out.append(('s', k[2]) if plain and k[2].strip() else ('k', k[0]))
    out.append(('h', body[pos:]))
    g = (HERE / 'guard.js').read_text(encoding='utf-8')
    res = [f'<script>{(HERE / "bind.js").read_text(encoding="utf-8").replace("{S}", S)}</script>']
    for t, x in out:
        res.append(x if t == 'k' or not x.strip() else call('HJB.w' if t == 'h' else 'HJB.r', x))
    res.append(call('HJB.r', g))
    return head + ''.join(res) + tail


if __name__ == '__main__':
    a, b = map(pathlib.Path, sys.argv[1:3])
    s = a.read_text(encoding='utf-8'); r = bind(s); b.parent.mkdir(parents=True, exist_ok=True); b.write_text(r, encoding='utf-8')
    print(a, len(s.encode()) // 1024, '→', len(r.encode()) // 1024, 'KB')
