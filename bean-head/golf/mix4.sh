#!/usr/bin/env bash
# bean-head/golf/mix4.sh <out.wav>   Scene 4: voice on top, effects on the beats of scene4.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("wind 0.35 0 0.3 5.8" "chime 0.8 40 0.01 1.2" "swoosh 0.4 500 0.05 0.5" "boing 0.2 980 0.01 0.4" "swoosh 0.45 1680 0.03 0.4" "swoosh 0.4 2350 0.03 0.5" "stomp 0.6 2870 0.01 0.4" "boing 0.2 3060 0.01 0.5" "creak 0.45 4300 0.02 1.2" "stomp 0.6 4400 0.01 0.4" "fall 0.25 4750 0.01 0.9")
in=(-i temp-voice4.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:5.8,afade=t=out:st=5.7:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
