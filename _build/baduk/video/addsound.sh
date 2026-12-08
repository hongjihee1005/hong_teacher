#!/bin/bash
# 소리 입히기: ./addsound.sh 소리없는영상폴더 출력폴더 — 폴더 안 '바둑개념돋보기_N편_….mp4'마다 audio.py로 소리를 만들어 입힘(영상은 다시 찍지 않음)
set -e
IN="$1"; OUT="$2"; mkdir -p "$OUT"; D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
for f in "$IN"/바둑개념돋보기_*편_*.mp4; do
  b=$(basename "$f"); n=$(echo "$b" | sed -E 's/^바둑개념돋보기_([0-9]+)편_.*/\1/')
  python3 "$D/audio.py" "ep$n" "$T/ep$n.wav"
  ffmpeg -hide_banner -loglevel error -y -i "$f" -i "$T/ep$n.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart "$OUT/$b"
done
rm -rf "$T"
