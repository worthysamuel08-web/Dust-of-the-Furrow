#!/usr/bin/env bash
# bean-head/rail-fire/mix5.sh <out.wav>   Scene 5: voice on top, effects on the beats of scene5.js. The train is deliberately silent. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("steam 0.3 60 0.02 0.5" "wind 0.22 200 0.4 7" "meadow 2.2 700 0.3 1.3" "swoosh 0.3 1900 0.03 0.4" "snow-steps 0.6 2240 0.03 0.6" "boing 0.3 3680 0.01 0.6" "chime 1.2 4000 0.01 1.2" "swoosh 0.45 5720 0.03 0.4" "ice-cubes 5 6250 0.01 0.95")
in=(-i temp-voice5.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=180[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:7.2,afade=t=out:st=7.1:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
