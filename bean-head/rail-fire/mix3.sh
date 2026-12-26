#!/usr/bin/env bash
# bean-head/rail-fire/mix3.sh <out.wav>   Scene 3: voice on top, effects on the beats of scene3.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("wind 0.25 0 0.05 7.1" "campfire 0.1 0 0.1 5" "steam 0.35 0 0.02 1.4" "slab-thud 0.32 1400 0.005 0.4" "swoosh 0.25 1950 0.03 0.5" "swoosh 0.4 4020 0.03 0.4" "ice-crackle 1.1 5560 0.1 1.05" "creak 0.8 5700 0.1 0.95" "knock 1.5 6610 0.005 0.16" "steam 0.4 6980 0.12 0.75" "meadow 3.2 7250 0.3 4.6")
# a knock each time an axle crosses a gap: the car moves 4.2 m/s, gaps are 1.5 m apart, axles sit 0.55 m either side of its centre
for n in $(seq -2 5); do for base in 9928.6 9833.3; do rows+=("$(awk -v b=$base -v n=$n 'BEGIN{t=b+n*357.143; v=(t<9500)?0.35:(t>10700?1.25:0.85); printf "knock %.2f %d 0.002 0.12", v, t}')" "$(awk -v b=$base -v n=$n 'BEGIN{t=b+n*357.143; printf "pipe %.2f %d 0.002 0.14", (t<9500)?0.04:0.1, t}')"); done; done
in=(-i temp-voice3.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=180[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:11.9,afade=t=out:st=11.75:d=0.15,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
