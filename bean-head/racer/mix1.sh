#!/usr/bin/env bash
# bean-head/racer/mix1.sh <out.wav>   Scene 1: voice on top, effects on the beats of scene1.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("crickets 0.05 0 0.05 10.7" "brush 0.5 10 0.01 0.5" "brush 0.45 700 0.02 0.75" "brush 0.4 1750 0.02 0.75" "brush 0.4 2750 0.02 0.65" "brush 0.5 3600 0.02 0.7" "brush 0.5 4500 0.02 0.8" "pour 0.18 4000 0.2 1.6" "swoosh 0.22 5550 0.05 0.5" "laugh 0.42 5800 0.02 2.0" "swoosh 0.18 7900 0.05 0.5")
in=(-i temp-voice1.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:10.7,afade=t=out:st=10.6:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
