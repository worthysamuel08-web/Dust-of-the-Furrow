#!/usr/bin/env bash
# bean-head/golf/mix1.sh <out.wav>   Scene 1: voice on top, effects on the beats of scene1.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("birds 0.3 0 0.05 8.2" "bonk 0.75 250 0.003 0.45" "bonk 0.6 830 0.003 0.45" "bonk 0.65 1390 0.003 0.4" "bonk 0.75 1790 0.003 0.45" "swoosh 0.25 2080 0.03 0.4" "coins 0.4 3330 0.01 0.9" "stomp 0.4 4050 0.01 0.4" "swoosh 0.3 4020 0.03 0.4" "coins2 0.4 5450 0.02 1.2" "bonk 0.8 6970 0.003 0.45" "boing 0.25 7030 0.01 0.5" "bonk 0.8 7490 0.003 0.45")
in=(-i temp-voice1.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:8.2,afade=t=out:st=8.1:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
