#!/usr/bin/env bash
# bean-head/racer/mix2.sh <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("crowd 0.16 0 0.05 9.6" "birds 0.05 0 0.1 9.6" "swoosh 0.2 60 0.05 0.6" "shine 0.22 1300 0.01 1.2" "glass-tap 0.5 2500 0 0.6" "glass-tap 0.5 2740 0 0.6" "glass-tap 0.55 3500 0 0.8" "shine 0.24 3800 0.01 1.0" "swoosh 0.16 4400 0.05 0.5" "swoosh 0.14 6300 0.05 0.5" "coin 0.4 7200 0 0.8" "clap 0.3 7950 0 0.3")
in=(-i temp-voice2.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:9.6,afade=t=out:st=9.5:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
