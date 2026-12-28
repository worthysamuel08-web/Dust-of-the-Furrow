#!/usr/bin/env bash
# bean-head/chips/mix3.sh <out.wav>   Scene 3: voice on top, effects on the beats of scene3.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("thud 0.3 100 0.01 0.4" "thud 0.25 420 0.01 0.4" "thud 0.3 760 0.01 0.4" "thud 0.25 1080 0.01 0.4" "thud 0.3 1420 0.01 0.4" "thud 0.25 1760 0.01 0.4" "thud 0.3 2120 0.01 0.4" "door 0.4 2820 0.01 0.45" "engine 0.13 2850 0.3 4.4" "gravel 0.4 3100 0.5 4.4" "engine 0.07 7150 0.3 3.2" "thud 0.45 4000 0.01 0.5" "thud 0.45 4500 0.01 0.5" "swoosh 9 4850 0.05 0.5" "thud 0.4 5100 0.01 0.5" "swoosh 9 5900 0.05 0.5" "bag 0.3 6350 0.02 0.8" "thud 0.4 6350 0.01 0.5")
for t in 8060 8400 8930 9290 9620; do rows+=("crunch 0.6 $t 0.01 0.4" "thud 0.55 $t 0.01 0.5"); done
in=(-i voice3.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-0.15))"):d=0.15,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,apad=whole_dur=10.4,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:10.4,afade=t=out:st=10.3:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
