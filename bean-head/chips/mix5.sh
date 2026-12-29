#!/usr/bin/env bash
# bean-head/chips/mix5.sh <out.wav>   Scene 5: voice on top, effects on the beats of scene5.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("swoosh 7 1350 0.05 0.5" "gas 0.16 1550 0.2 1.4" "coin 0.2 1620 0.01 0.6" "bag 0.25 2750 0.02 0.7" "puff 0.45 3300 0.02 0.7" "swoosh 7 4000 0.05 0.5" "chime 0.2 4300 0.3 1.6")
for t in 4620 4750 4880 5010 5140 5270 5400 5530 5660; do rows+=("boing 0.16 $t 0.01 0.35"); done
for t in 5950 6420 6740; do rows+=("thud 0.5 $t 0.01 0.5" "puff 0.3 $t 0.01 0.4"); done
rows+=("gas 0.3 7100 0.2 0.8" "swoosh 10 7250 0.05 0.5" "chime 0.28 7600 0.4 4.6")
for t in 8250 8580 8910 9240; do rows+=("bag 0.25 $t 0.02 0.4"); done
for t in 10340 10500 10660 10820 10980 11140; do rows+=("puff 0.45 $t 0.01 0.5"); done
rows+=("cheer 0.3 10400 0.3 1.9" "coin 0.35 11400 0.01 0.8")
in=(-i "${2:-temp-voice5.mp3}"); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-0.15))"):d=0.15,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,apad=whole_dur=12.3,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:12.3,afade=t=out:st=12.15:d=0.15,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
