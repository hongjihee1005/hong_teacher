# -*- coding: utf-8 -*-
"""차시 설명 영상의 읽어 주는 소리 만들기 — make.js가 부름
    python3 tts.py 목록.json 폴더
목록 = [{"id": "0007", "text": "읽을 말"}, …] → 폴더/0007.mp3 (이미 있으면 건너뜀 — 같은 글이면 다시 만들지 않음)
목소리: 마이크로소프트 Edge 읽어 주기(edge-tts, ko-KR-SunHiNeural). 공식 API가 아니어서 쓰임 조건은 따로 확인할 것.
이 환경은 HTTPS를 검사용 인증서로 다시 감싸므로, 환경에 있는 인증서 묶음(SSL_CERT_FILE 또는 /root/.ccr/ca-bundle.crt)을 씀."""
import asyncio, json, os, ssl, sys
import edge_tts
import edge_tts.communicate as C

CA = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA):
    C._SSL_CTX = ssl.create_default_context(cafile=CA)
VOICE = os.environ.get('VOICE', 'ko-KR-SunHiNeural')
RATE = os.environ.get('RATE', '-5%')


async def one(sem, it, out):
    p = os.path.join(out, it['id'] + '.mp3')
    if os.path.exists(p) and os.path.getsize(p) > 0:
        return
    async with sem:
        for k in range(4):
            try:
                await edge_tts.Communicate(it['text'], VOICE, rate=RATE).save(p + '.part')
                os.replace(p + '.part', p)
                return
            except Exception as e:  # 잠깐 끊기면 다시
                if k == 3:
                    raise
                await asyncio.sleep(2 * (k + 1))


async def main(lst, out):
    os.makedirs(out, exist_ok=True)
    items = json.load(open(lst, encoding='utf-8'))
    sem = asyncio.Semaphore(6)
    await asyncio.gather(*(one(sem, it, out) for it in items))


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1], sys.argv[2]))
