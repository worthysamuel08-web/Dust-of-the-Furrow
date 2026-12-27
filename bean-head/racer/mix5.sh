#!/usr/bin/env bash
# bean-head/racer/mix5.sh <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("slow-hum 0.22 0 0.2 4.9" "stretch 0.45 950 0.02 1.1" "shine 0.3 1950 0.05 1.4" "shine 0.22 2600 0.05 1.2" "stretch 0.3 3080 0.02 0.5" "glass-web 0.4 3480 0 0.8" "glass-tap 0.4 3620 0 0.6" "swoosh 0.35 4800 0.1 0.7" "engine 0.34 4850 0.1 2.0" "gravel 0.22 4850 0.1 1.7" "cheer 0.62 5350 0.08 2.0" "swoosh 0.42 6700 0.1 0.8" "highway 0.4 6950 0.3 3.25" "swoosh 0.2 7350 0.1 0.7" "shine 0.18 9000 0.02 1.2")
in=(-i temp-voice5.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,afade=t=out:st=$(python3 -c "print(max(0,$l-.3))"):d=0.3,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=3.5:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:10.2,afade=t=out:st=9.9:d=0.3,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
