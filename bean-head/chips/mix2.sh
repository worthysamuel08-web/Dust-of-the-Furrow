#!/usr/bin/env bash
# bean-head/chips/mix2.sh <out.wav>   Scene 2: voice on top, effects on the beats of scene2.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("pour 0.55 0 0.02 2.9" "crunch 0.6 3110 0.01 0.35" "thud 0.4 3110 0.01 0.5" "crunch 0.6 3550 0.01 0.35" "thud 0.4 3550 0.01 0.5" "crunch 0.65 4040 0.01 0.35" "thud 0.45 4040 0.01 0.5" "crunch 0.7 4490 0.01 0.4" "thud 0.5 4490 0.01 0.5" "swoosh 9 5050 0.05 0.5" "smack 0.4 5760 0.01 0.5" "smack 0.45 6860 0.01 0.5" "swoosh 9 8250 0.05 0.5" "crowd 0.2 8700 0.2 2.5" "cheer 0.22 9500 0.2 1.7" "bag 0.45 9300 0.02 1.2" "coin 0.3 9750 0.01 0.8" "coin 0.3 10250 0.01 0.8")
in=(-i voice2.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-0.15))"):d=0.15,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:11.3,afade=t=out:st=11.2:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
