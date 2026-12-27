#!/usr/bin/env bash
# bean-head/racer/mix4.sh <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("glass-ticks 0.35 0 0.02 0.46" "glass-burst 1.0 460 0 2.2" "slow-hum 0.28 500 0.1 1.6" "engine 0.26 1900 0.3 1.7" "skid 0.42 2050 0.15 1.8" "bale 0.75 2720 0 0.8" "bale 0.6 2950 0 0.8" "gravel 0.25 1900 0.2 2.0" "crowd-gasp 0.4 2900 0.05 1.6" "swoosh 0.4 4450 0.1 0.7" "engine 0.3 4500 0.2 0.8" "slowdown 0.35 5000 0.05 1.0" "stone-kick 0.45 5140 0 0.5" "slow-hum 0.26 5200 0.3 5.5" "glass-hit 0.7 5900 0 1.0" "glass-web 0.75 7580 0 1.2" "shine 0.22 8900 0.02 1.3" "crowd-gasp 0.25 9700 0.1 1.2")
in=(-i temp-voice4.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-.25))"):d=0.25,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:10.9,afade=t=out:st=10.8:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
