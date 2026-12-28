#!/usr/bin/env bash
# bean-head/chips/mix1.sh <out.wav>   Scene 1: voice on top, effects on the beats of scene1.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("gas 0.55 0 0.01 1.15" "stretch 0.35 150 0.02 1.0" "ratchet 0.22 1400 0.05 1.2" "pour 0.6 2900 0.05 1.95" "gas 0.55 5780 0.02 1.15" "stretch 0.4 5850 0.02 1.1" "swoosh 0.3 7100 0.05 0.5" "crowd 0.2 7500 0.3 3.7" "crowd-gasp 0.3 8050 0.02 1.2" "bag 0.7 8350 0.02 1.3" "bag 0.5 9500 0.02 1.0" "puff 0.6 10050 0.02 1.1")
in=(-i temp-voice1.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-0.15))"):d=0.15,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:11.2,afade=t=out:st=11.1:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
