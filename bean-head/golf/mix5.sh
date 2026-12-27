#!/usr/bin/env bash
# bean-head/golf/mix5.sh <out.wav>   Scene 5: voice on top, effects on the beats of scene5.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("wind 0.5 0 0.2 3.8" "swoosh 0.4 60 0.05 0.5" "swoosh 0.35 1000 0.05 0.5" "swoosh 0.5 1720 0.05 0.5" "stomp 0.5 2060 0.005 0.4" "drive 0.6 2690 0.002 0.6" "swoosh 0.6 2720 0.03 0.6")
in=(-i temp-voice5.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:3.8,afade=t=out:st=3.7:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
