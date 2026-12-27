#!/usr/bin/env bash
# bean-head/racer/mix3.sh <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("engine 0.34 0 0.05 4.3" "gravel 0.3 0 0.05 4.3" "crowd 0.14 0 0.05 4.0" "slowdown 0.5 3300 0.05 1.4" "slow-hum 0.3 4000 0.4 5.0" "stone-kick 0.6 4300 0 0.5" "swoosh 0.3 5300 0.2 0.8" "glass-hit 0.95 6060 0 1.4" "glass-ticks 0.5 6350 0.02 2.6")
in=(-i temp-voice3.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-.3))"):d=0.3,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:9,afade=t=out:st=8.9:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
