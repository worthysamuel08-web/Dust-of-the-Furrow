#!/usr/bin/env bash
# bean-head/golf/mix6.sh <out.wav>   Scene 6: voice on top, effects on the beats of scene6.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("birds 0.25 0 0.05 9.6" "swoosh 0.45 380 0.03 0.4" "drive 1 550 0.002 0.6" "wind 0.4 700 0.2 3.2" "swoosh 0.4 3250 0.05 0.5" "bonk 0.9 4010 0.002 0.45" "stomp 1 4010 0.002 0.4" "can-drop 0.35 4030 0.01 0.6" "fob 0.25 4300 0.002 0.5" "fob 0.25 4900 0.002 0.5" "stomp 0.4 4790 0.005 0.3" "stomp 0.25 6500 0.01 0.3" "stomp 0.25 6850 0.01 0.3" "swoosh 0.3 7750 0.03 0.4")
in=(-i temp-voice6.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:9.6,afade=t=out:st=9.52:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
