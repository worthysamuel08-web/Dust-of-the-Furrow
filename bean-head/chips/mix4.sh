#!/usr/bin/env bash
# bean-head/chips/mix4.sh <out.wav>   Scene 4: voice on top, effects on the beats of scene4.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("bag 0.35 250 0.02 0.8" "gas 0.18 900 0.4 1.6" "swoosh 7 1750 0.05 0.5" "bag 0.35 1900 0.02 0.8" "pour 0.45 2250 0.05 2.3" "crowd-gasp 0.3 3850 0.05 1.6" "thud 0.3 4650 0.01 0.4" "swoosh 9 5450 0.05 0.5" "stretch 0.25 6200 0.05 0.45" "puff 0.7 6600 0.01 1.0" "gas 0.25 6650 0.05 1.5" "chime 0.3 6900 0.3 3.0" "crowd-gasp 0.35 7050 0.05 1.5" "cheer 0.22 9600 0.2 2.2" "swoosh 7 8650 0.05 0.5" "coin 0.3 10420 0.01 0.8" "coin 0.3 11000 0.01 0.8")
in=(-i voice4.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-0.15))"):d=0.15,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,apad=whole_dur=11.9,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:11.9,afade=t=out:st=11.8:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
