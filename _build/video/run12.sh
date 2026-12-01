#!/bin/bash
# 1·2학년 차시 영상 최종(선희 음성·배경음악·썸네일): ./run12.sh 1 1 2 3  (학년, 화 번호들). 된 화는 건너뜀.
cd /home/user/hong_teacher/_build/video
SP=/tmp/claude-0/-home-user-hong-teacher/08391605-74f2-5ef3-bae5-9935ee82c241/scratchpad
PY=/opt/manimenv/bin/python
G=$1; shift
fin() { n=$1; EP=$(printf "g${G}ep%02d" $n); [ -f $EP/${EP}_final_thumb.mp4 ] && [ -f $EP/${EP}_final_voice.mp4 ] && [ "${FORCE:-}" != 1 ] && return
  rm -f $EP/${EP}_final_thumb.mp4 $EP/${EP}_final_voice.mp4
  GRADE=$G MEDIA=$SP/m12p_${G}_$n MANIM=/opt/manimenv/bin/manim ./render.sh $n preview > $SP/p12_${G}_$n.log 2>&1 || { echo "P_FAIL $G $n"; return; }
  rm -rf $SP/m12p_${G}_$n $EP/${EP}_preview.mp4
  python3 voice.py prep $EP > $SP/vp12_${G}_$n.log 2>&1 || { echo "PREP_FAIL $G $n"; return; }
  GRADE=$G MEDIA=$SP/m12f_${G}_$n MANIM=/opt/manimenv/bin/manim ./render.sh $n final > $SP/f12_${G}_$n.log 2>&1 || { echo "R_FAIL $G $n"; return; }
  python3 voice.py prep $EP >> $SP/vp12_${G}_$n.log 2>&1
  python3 voice.py check $EP > $SP/vc12_${G}_$n.log 2>&1 || { GRADE=$G MEDIA=$SP/m12f_${G}_$n MANIM=/opt/manimenv/bin/manim ./render.sh $n final >> $SP/f12_${G}_$n.log 2>&1; python3 voice.py check $EP >> $SP/vc12_${G}_$n.log 2>&1 || echo "OVERLAP $G $n"; }
  rm -rf $SP/m12f_${G}_$n
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$EP/${EP}_final.mp4")
  (flock 9; $PY music/gen_bgm.py "$DUR" --style piano > /dev/null 2>&1
   WAV=$(ls -t music/bgm_piano_*s.wav | head -1); MID=${WAV%.wav}.mid
   ffmpeg -v error -y -i "$WAV" -c:a libmp3lame -b:a 192k "music/bgm_${EP}_piano.mp3"
   [ -f "$MID" ] && mv "$MID" "music/bgm_${EP}_piano.mid"; rm -f "$WAV") 9>$SP/bgm.lock
  GRADE=$G $PY add_bgm.py $n "music/bgm_${EP}_piano.mp3" --tag piano > /dev/null 2>&1 || { echo "BGM_FAIL $G $n"; return; }
  python3 voice.py mix $EP > /dev/null 2>&1 || { echo "MIX_FAIL $G $n"; return; }
  $PY thumbs.py $EP > /dev/null 2>&1 || { echo "TH_FAIL $G $n"; return; }
  THUMB_SRC=voice ./add_thumb.sh $EP > /dev/null 2>&1 || { echo "THUMB_FAIL $G $n"; return; }
  rm -rf media/frames/$EP; GRADE=$G FRAME_AT=mid $PY frames.py $n final "media/frames/$EP" > /dev/null 2>&1
  echo "DONE $G $n $DUR"; }
for n in "$@"; do fin $n; done
