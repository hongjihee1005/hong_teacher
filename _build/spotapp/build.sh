#!/bin/bash
# 화면 스팟 윈도우 프로그램 만들기 (apt: g++-mingw-w64-x86-64, python3 pillow)
set -e; cd "$(dirname "$0")"; T=$(mktemp -d)
python3 - "$T" <<'P'
import sys;from PIL import Image,ImageDraw
Image.open('../logo/logo110.png').save(sys.argv[1]+'/logo.png')
S=1024;i=Image.new('RGBA',(S,S));d=ImageDraw.Draw(i)
d.rounded_rectangle((32,32,992,992),210,fill='#3B3277');d.ellipse((252,252,772,772),fill='#FFE14D')
d.polygon([(470,400),(470,760),(556,680),(616,800),(676,770),(618,656),(730,650)],fill='#fff',outline='#3B3277',width=22)
i.resize((256,256),Image.LANCZOS).save(sys.argv[1]+'/spot.ico',sizes=[(s,s) for s in(16,24,32,48,64,256)])
P
cp spot.cpp spot.rc spot.manifest lamp.png "$T"; cd "$T"
x86_64-w64-mingw32-windres spot.rc -O coff -o r.o
x86_64-w64-mingw32-g++ -O2 -s -municode -mwindows -static -Wall -Wno-unknown-pragmas spot.cpp r.o -o ScreenSpot.exe -lgdiplus -lwinmm -lcomdlg32 -lole32 -lgdi32 -Wl,--no-insert-timestamp
cd - >/dev/null; mkdir -p ../../lesson-tools/media; cp "$T/ScreenSpot.exe" "${1:-../../lesson-tools/media/ScreenSpot.exe}"; rm -r "$T"
